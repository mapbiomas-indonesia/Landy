var regionName = 'Region_1';

var year_list = [
                  1988, 1989, 1990, 1991, 1992,
                  1993, 1994, 1995, 1996, 1997, 
                  1998, 1999, 2000, 2001, 2002, 
                  2003, 2004, 2005, 2006, 2007, 
                  2008, 2009, 2010, 2011, 2012, 
                  2013, 2014, 2015, 2016, 2017, 
                  2018, 2019, 2020, 2021, 2022, 
                  2023, 2024
                ];

var results = [];

for (var i = 0; i < year_list.length; i++) {
  var year = year_list[i];

  var regions = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/MBI_regions_v4_main_island_v2');
  var selectedRegion = regions.filter(ee.Filter.eq('Region_ID', regionName));
  var region = typeof (userRegion) !== 'undefined' ? userRegion : selectedRegion;

  // var idn_buff_20km = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/RBI_250K_IDN_vertex_simplified_polygon_buffer_20km');

  var classificationMap = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/04_filters/05c_basic_C4_filter_temporal')
    .select('classification_' + year)
    .rename('classification');

  var validation_primary_points = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_primary_sample_raw_IDN-points_v1')
    .filterMetadata('type', 'equals', 'validation')
    // .filterBounds(idn_buff_20km)
    .filterBounds(region);

  var validation_complementary_points = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_primary_sample_raw_smaller_scope_IDN-points_v1')
    .filterMetadata('type', 'equals', 'validation')
    // .filterBounds(idn_buff_20km)
    .filterBounds(region);

  var validation_points = validation_primary_points.merge(validation_complementary_points);

  var samples = classificationMap.sampleRegions({
    collection: validation_points,
    properties: ['reference'],
    scale: 30
  });

  var confusionMatrix = samples.errorMatrix('reference', 'classification');
    print(year + ' Confusion Matrix:', confusionMatrix);
    print(year + ' Producer\'s Accuracy:', confusionMatrix.producersAccuracy());
    print(year + ' User\'s Accuracy:', confusionMatrix.consumersAccuracy());
    
  var overallAccuracy = confusionMatrix.accuracy();
  var kappa = confusionMatrix.kappa();
  var producersAccuracy = confusionMatrix.producersAccuracy();
  var consumersAccuracy = confusionMatrix.consumersAccuracy();

  var accuracyFeature = ee.Feature(null, {
    year: year,
    overall_accuracy: overallAccuracy,
    kappa: kappa, 
    // producers_accuracy: producersAccuracy,
    // users_accuracy    : consumersAccuracy
  });

  results.push(accuracyFeature);
}

var accuracyTable = ee.FeatureCollection(results);

Export.table.toDrive({
  collection: accuracyTable,
  description: 'accuracy_metrics_'+regionName,
  fileFormat: 'CSV'
});
