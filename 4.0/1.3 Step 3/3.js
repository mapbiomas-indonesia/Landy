var regionName             = 'Region_1' //Sumatera region in mapbiomas
var year                   = 2000 
var version                = 'a'
// The results of the comparison check in step '2.js' can be seen in the script below.
var regions  = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/MBI_regions_v4_main_island')
var selectedRegion = regions.filter(ee.Filter.eq('Region_ID', regionName));
var region = typeof (userRegion) !== 'undefined' ? userRegion : selectedRegion;

var classificationMap          =  ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_classify_primary_sample_island/03a_mbi_c4_basic_primary_sample_island_'+regionName+'_v1_'+year+'_'+version)
                                   .rename('classification')

//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Accuracy checking----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
var validation_points     = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_primary_sample_raw_IDN-points_v1')
                              .filterMetadata('type', 'equals', 'validation')
                              .filterBounds(region)
  print(validation_points.size(), 'Number of validation points')

var classificationMap          = classificationMap.rename('classification')

var samples = classificationMap.sampleRegions({
  collection: validation_points,
  properties: ['reference'],  
  scale: 30
});

var confusionMatrix = samples.errorMatrix('reference', 'classification');

print('Confusion Matrix:', confusionMatrix);
print('Overall Accuracy:', confusionMatrix.accuracy());
print('Producer\'s Accuracy:', confusionMatrix.producersAccuracy());
print('User\'s Accuracy:', confusionMatrix.consumersAccuracy());
print('Kappa:', confusionMatrix.kappa());