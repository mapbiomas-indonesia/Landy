/*
MapBiomas Indonesia Collection 4.0.

        Themes                  : Landcover dynamic - basic class.
        Covered period          : 1988-2024.
        
        Step                    : 05 Collecting primary samples in smaller scope v2.

Date                    : Wednesday, 11th June 2025.
*/

//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//General information (to be adjusted)----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
        /*
        Class code
        03: Forest (Hutan)
        13: Natural non forest (Tutupan alami selain hutan, misal: savana/padang rumput, rawa, semak, belukar)
        21: Other agriculture (Pertanian)
        25: Other non vegetated area (Tutupan bukan vegetasi, misal: pemukiman, jalan)
        33: Water (Perairan)
        */
        
var year_list   = [
                    1988, //1989,
                    1990, //1991, 1992, 1993, 1994,
                    1995, //1996, 1997, 1998, 1999,
                    2000, //2001, 2002, 2003, 2004,
                    2005, //2006, 2007, 2008, 2009,
                    2010, //2011, 2012, 2013, 2014,
                    2015, //2016, 2017, 2018, 2019,
                    2020, //2021, 2022, 2023, 
                    2024
                  ];

var region_name = 'Region_15' //--> divided into 35 regions

var version_out = 2     // Version that will be saved
var trainPoints = 10000   // Number of sample points saved for training
var validPoints = 3000   // Number of sample points saved for validation

var region      = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/MBI_regions_v4')
                    .filterMetadata('Region_ID', 'equals', region_name)
                    
      var blank = ee.Image(0).mask(0)
      Map.addLayer(blank.paint(region, 'AA0000', 2),  {'palette':'000000','opacity': 0.6}, 'Scope '+region_name, false)

var dir_mosaic      = 'projects/mapbiomas-indonesia/MOSAICS/Landsat_SR_C3'
// var dir_ref         = 'projects/mapbiomas-indonesia/COLLECTION3/Basic_Class_Col3/02_sample/03_stable_map_sample/06_stable_map_agreement_c1_c2'
var dirout_sample   = 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/'

var vis_landsat     = {'bands': ['median_swir1', 'median_nir', 'median_red'], 'min': 91.42, 'max': 4479.58, 'gamma': 1}

var palettes        = require('users/mapbiomas/modules:Palettes.js');
var mapbiomasPalette = palettes.get('classification7');
        var vis      = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};

// Rasterize primary sample classes and apply smaller_scope_v2 mask
var smaller_scope  = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_scope_smaller_v2').selfMask()
var primary_sample = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_primary_sample_raw_IDN-poly_v1')
    var sample_forest            = ee.Image(1).clip(primary_sample.filterMetadata('reference', 'equals', 3)).byte()
    var sample_natNon_forest     = ee.Image(2).clip(primary_sample.filterMetadata('reference', 'equals', 13)).byte()
    var sample_agriculture       = ee.Image(3).clip(primary_sample.filterMetadata('reference', 'equals', 21)).byte()
    var sample_non_veg           = ee.Image(4).clip(primary_sample.filterMetadata('reference', 'equals', 25)).byte()
    var sample_water             = ee.Image(5).clip(primary_sample.filterMetadata('reference', 'equals', 33)).byte()
        var primary_sample            = sample_forest.selfMask().blend(sample_natNon_forest.selfMask()).blend(sample_agriculture.selfMask())
                                                                .blend(sample_non_veg.selfMask()).blend(sample_water.selfMask())
                                                                .mask(smaller_scope)
                                                                .byte()
 // Rasterize complementary primary samples v1 and mask by smaller_scope_v2
var complement_sample_v1 = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_primary_sample_raw_smaller_scope_IDN-poly_v1')
    var sample_forest_comp_v1           = ee.Image(1).clip(complement_sample_v1.filterMetadata('reference', 'equals', 3)).byte()
    var sample_natNon_forest_comp_v1    = ee.Image(2).clip(complement_sample_v1.filterMetadata('reference', 'equals', 13)).byte()
    var sample_agriculture_comp_v1      = ee.Image(3).clip(complement_sample_v1.filterMetadata('reference', 'equals', 21)).byte()
    var sample_non_veg_comp_v1          = ee.Image(4).clip(complement_sample_v1.filterMetadata('reference', 'equals', 25)).byte()
    var sample_water_comp_v1            = ee.Image(5).clip(complement_sample_v1.filterMetadata('reference', 'equals', 33)).byte()
        var complement_sample_v1            = sample_forest_comp_v1.selfMask().blend(sample_natNon_forest_comp_v1.selfMask()).blend(sample_agriculture_comp_v1.selfMask())
                                                                .blend(sample_non_veg_comp_v1.selfMask()).blend(sample_water_comp_v1.selfMask())
                                                                .mask(smaller_scope)
                                                                .byte()

//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Collecting sample-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Landsat visualization
for (var year_id in year_list){
  var year   = year_list[year_id]
  
  var mosaic = ee.ImageCollection(dir_mosaic)
                    .filterMetadata('year_id', 'equals', year)
                    .mosaic()
                    .mask(smaller_scope)
                    .clip(region)
                    
  Map.addLayer(mosaic, vis_landsat, 'Landsat_'+year, false);  
}

//Sample reference visualizatuion
// Map.addLayer(ee.Image(dir_ref).clip(region).selfMask(), vis, 'Ref stable map')

var samplesList = [c03_forest, c13_natural_non_forest, c21_agriculture, c25_other_non_vegetated, c33_water]

//------------------------------------------------------------------
// User defined functions
//------------------------------------------------------------------
/**
* 
* @param {*} collection 
* @param {*} seed 
*/
var shuffle = function (collection, seed) {

    // Adds a column of deterministic pseudorandom numbers to a collection.
    // The range 0 (inclusive) to 1000000000 (exclusive).
    collection = collection.randomColumn('random', seed || 1)
        .sort('random', true)
        .map(
            function (feature) {
                var rescaled = ee.Number(feature.get('random'))
                    .multiply(1000000000)
                    .round();
                return feature.set('new_id', rescaled);
            }
        );

    // list of random ids
    var randomIdList = ee.List(
        collection.reduceColumns(ee.Reducer.toList(), ['new_id'])
        .get('list'));

    // list of sequential ids
    var sequentialIdList = ee.List.sequence(1, collection.size());

    // set new ids
    var shuffled = collection.remap(randomIdList, sequentialIdList, 'new_id');

    return shuffled;
};

var totalSample = ee.List(samplesList).iterate(
    function (sample, totalSample) {
        return ee.FeatureCollection(totalSample).merge(sample);
    },
    samplesList[0]
);
totalSample = ee.FeatureCollection(totalSample).filterBounds(region);

var amostraTotalimg = totalSample.reduceToImage({properties: ['reference'],reducer: ee.Reducer.first()})
amostraTotalimg = amostraTotalimg.select([0],['reference'])

// shuffle points and reindex them
var shuffledpoly = shuffle(totalSample, 2);

// split range in %
var splitRange = [0.0, 0.7, 1.0];

var sizepoly = shuffledpoly.size();

var filter1 = ee.Filter.rangeContains('new_id',
    sizepoly.multiply(splitRange[0]).round().add(1),
    sizepoly.multiply(splitRange[1]).round());

var filter2 = ee.Filter.rangeContains('new_id',
    sizepoly.multiply(splitRange[1]).round().add(1),
    sizepoly.multiply(splitRange[2]).round());

var trainingpoly = shuffledpoly.filter(filter1)
    .map(function (feature) {
        return feature.set('type', 'training');
    });
    
var validationpoly = shuffledpoly.filter(filter2)
    .map(function (feature) {
        return feature.set('type', 'validation');
    });

var labeledSamplespoly = validationpoly.merge(trainingpoly);

var validation = amostraTotalimg.stratifiedSample({
    'numPoints': validPoints,
    'classBand': 'reference',
    'region': validationpoly.filterBounds(region),
    'scale': 30,
    'seed': 1,
    'dropNulls': true,
    'geometries':true
});

validation = validation
    .map(function (feature) {
        return feature.set('type', 'validation');
    });
var training = amostraTotalimg.stratifiedSample({
    'numPoints': trainPoints,
    'classBand': 'reference',
    'region': trainingpoly.filterBounds(region),
    'scale': 30,
    'seed': 1,
    'dropNulls': true,
    'geometries':true
});
training = training
    .map(function (feature) {
        return feature.set('type', 'training');
    });

print('# c03_forest', training.filterMetadata('reference', 'equals', 3).size())
print('# c13_natural_non_forest', training.filterMetadata('reference', 'equals', 13).size())
print('# c21_agriculture', training.filterMetadata('reference', 'equals', 21).size())
print('# c25_other_non_vegetated', training.filterMetadata('reference', 'equals', 25).size())
print('# c33_water', training.filterMetadata('reference', 'equals', 33).size())

var labeledSamples = validation.merge(training);

//print(labeledSamplespoly)
//print(labeledSamples.size())

var inconsistent            = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03d_mbi_c4_inconsistent_scope_smaller_v2').selfMask()

Map.addLayer(inconsistent.clip(region), {palette: 'purple'}, 'Most inconsistent area', false)
Map.addLayer(primary_sample.selfMask().clip(region), {min:1, max:5, palette: ['#00ff3f', '#d2ffa7', '#ffff00', '#875555', '#6481ff']}, 'Primary sample')
Map.addLayer(complement_sample_v1.selfMask().clip(region), {min:1, max:5, palette: ['#00ff3f', '#d2ffa7', '#ffff00', '#875555', '#6481ff']}, 'Complementary sample v1')

//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Exporting sample----------------------------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

Export.table.toAsset({
    "collection": labeledSamplespoly,
    "description": 'mbi_c4_primary_sample_raw_smaller_scope_' + region_name + '-poly_v'+version_out,
    "assetId": dirout_sample + 'mbi_c4_primary_sample_raw_smaller_scope_' + region_name + '-poly_v'+version_out,
});

Export.table.toAsset({
    "collection": ee.FeatureCollection(labeledSamples),
    "description": 'mbi_c4_primary_sample_raw_smaller_scope_' + region_name + '-points_v'+version_out,
    "assetId": dirout_sample + 'mbi_c4_primary_sample_raw_smaller_scope_' + region_name + '-points_v'+version_out,
});