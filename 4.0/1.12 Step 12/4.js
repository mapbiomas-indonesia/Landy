// 12.3. merging and creating stable map v3

var mosaics  = ee.ImageCollection('projects/mapbiomas-indonesia/MOSAICS/Landsat_SR_C3')
                 .filter(ee.Filter.eq('year_id', 2023))
                 .mosaic()

var mosaic_scope  = ee.Image(1).mask(mosaics.select('slope').neq(0).selfMask()).selfMask()

// Map.addLayer(mosaics)

var idn_buff_20km     = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/RBI_250K_IDN_vertex_simplified_polygon_buffer_20km')

var regions  = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/MBI_regions_v4_main_island_v2')
    var region_1      = regions.filter(ee.Filter.eq('Region_ID', 'Region_1'));
    var region_2      = regions.filter(ee.Filter.eq('Region_ID', 'Region_2'));
    var region_3      = regions.filter(ee.Filter.eq('Region_ID', 'Region_3'));
    var region_4      = regions.filter(ee.Filter.eq('Region_ID', 'Region_4'));
    var region_5      = regions.filter(ee.Filter.eq('Region_ID', 'Region_5'));
    var region_6      = regions.filter(ee.Filter.eq('Region_ID', 'Region_6'));

  // Map.addLayer(idn_buff_20km, {color: 'grey'}, 'IDN buffer 20km')
  //   Map.addLayer(regions, {color: 'purple'}, 'MBI region')

// Stable map in smaller scope v2
var img1 = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_smaller_scope_v2_32_freq')
var img2 = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_smaller_scope_v2_30_freq')
var img3 = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_smaller_scope_v2_28_freq')
var img4 = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_smaller_scope_v2_26_freq')

/*
selected stable map in smaller scope v2 for each island region :
    Region 1	: f 28, n28, a32, o26, w26
    Region 2	: f 32, n30, a28, o26, w26
    Region 3	: f 26, n28, a30, o26, w26
    Region 4	: f 26, n28, a30, o26, w26
    Region 5	: f 28, n26, a30, o26, w26
    Region 6	: f 30, n26, a30, o26, w26
*/

var palettes        = require('users/mapbiomas/modules:Palettes.js');
  var mapbiomasPalette = palettes.get('classification7');
    var visParams = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};

var forest_merge      = img3.eq(3).clip(region_1).selfMask().blend(img1.eq(3).clip(region_2).selfMask())
                                                            .blend(img4.eq(3).clip(region_3).selfMask())
                                                            .blend(img4.eq(3).clip(region_4).selfMask())
                                                            .blend(img3.eq(3).clip(region_5).selfMask())
                                                            .blend(img2.eq(3).clip(region_6).selfMask())
                                                            .byte()
    var forest        = ee.Image(3).mask(forest_merge).selfMask().byte()

var natNon_forest_merge      = img3.eq(13).clip(region_1).selfMask().blend(img2.eq(13).clip(region_2).selfMask())
                                                                    .blend(img3.eq(13).clip(region_3).selfMask())
                                                                    .blend(img3.eq(13).clip(region_4).selfMask())
                                                                    .blend(img4.eq(13).clip(region_5).selfMask())
                                                                    .blend(img4.eq(13).clip(region_6).selfMask())
                                                                    .byte()
    var natNon_forest        = ee.Image(13).mask(natNon_forest_merge).selfMask().byte()

var agri_merge      = img1.eq(21).clip(region_1).selfMask().blend(img3.eq(21).clip(region_2).selfMask())
                                                           .blend(img2.eq(21).clip(region_3).selfMask())
                                                           .blend(img2.eq(21).clip(region_4).selfMask())
                                                           .blend(img2.eq(21).clip(region_5).selfMask())
                                                           .blend(img2.eq(21).clip(region_6).selfMask())
                                                           .byte()
    var agri        = ee.Image(21).mask(agri_merge).selfMask().byte()

var nonVeg_merge      = img4.eq(25).clip(region_1).selfMask().blend(img4.eq(25).clip(region_2).selfMask())
                                                             .blend(img4.eq(25).clip(region_3).selfMask())
                                                             .blend(img4.eq(25).clip(region_4).selfMask())
                                                             .blend(img4.eq(25).clip(region_5).selfMask())
                                                             .blend(img4.eq(25).clip(region_6).selfMask())
                                                             .byte()
    var nonVeg        = ee.Image(25).mask(nonVeg_merge).selfMask().byte()

var water_merge      = img4.eq(33).clip(region_1).selfMask().blend(img4.eq(33).clip(region_2).selfMask())
                                                            .blend(img4.eq(33).clip(region_3).selfMask())
                                                            .blend(img4.eq(33).clip(region_4).selfMask())
                                                            .blend(img4.eq(33).clip(region_5).selfMask())
                                                            .blend(img4.eq(33).clip(region_6).selfMask())
                                                            .byte()
    var water        = ee.Image(33).mask(water_merge).selfMask().byte()

//----------------------------------------------------------------------------------------------------------------------------------------------
var stable_map       = water.selfMask().blend(forest.selfMask()).blend(natNon_forest.selfMask()).blend(agri.selfMask()).blend(nonVeg.selfMask())
                                       .mask(mosaic_scope)
                                       .selfMask().byte()
    Map.addLayer(stable_map, visParams, 'stable map')

Export.image.toAsset({
  image         :stable_map, 
  description   : '03a_mbi_c4_stable_map_v3', 
  assetId       : 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_v3', 
  region        : geometry, 
  scale         : 30, 
  maxPixels     : 1e13, 
})
