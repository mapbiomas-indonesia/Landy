// 10.3.  limiting point samples with poly sample in smaller scope v2 (per region)



var primary             = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_primary_sample_raw_IDN-poly_v1')
var complement_v1       = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_primary_sample_raw_smaller_scope_IDN-poly_v1')
var complement_v2       = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_primary_sample_raw_smaller_scope_IDN-poly_v2')

// ## Training Sample Initialization

// This script loads three training sample FeatureCollections from MapBiomas Indonesia Collection 4:

// -Primary sample (v1) – Main reference polygons for supervised classification.
// -Complement sample (v1)– Additional training samples with smaller spatial scope.
// -Complement sample (v2) – Updated complementary dataset with refined coverage.

// **These datasets are used as labeled polygon inputs for land cover classification model development and validation workflows in Google Earth Engine.**

var merge_all_sample    = primary.merge(complement_v1).merge(complement_v2)

var all_sample_img         = ee.Image(1).clip(merge_all_sample).selfMask()

var smaller_scope_v2    = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_scope_smaller_v2').selfMask()

Map.addLayer(smaller_scope_v2, {palette: 'red'}, 'Smaller scope v2')
Map.addLayer(all_sample_img, {palette: 'yellow'}, 'complement v2')
  
  // Map.addLayer(primary, {color: 'brown'}, 'Sample primary')
  // Map.addLayer(complement_v1, {color: 'pink'}, 'Sample comp v1')
  // Map.addLayer(complement_v2, {color: 'blue'}, 'Sample comp v2')
  
  
var merge               = all_sample_img.selfMask().addBands(smaller_scope_v2.multiply(2).selfMask()).reduce(ee.Reducer.sum())
  var sample_inside_scope     = merge.eq(3).selfMask()
Map.addLayer(sample_inside_scope, {palette: 'green'}, 'sample inside')

var sample_inside_vec   = sample_inside_scope.reduceToVectors({
                                              reducer: null, 
                                              geometry: geometry, 
                                              scale   : 30, 
                                              geometryType : 'polygon', 
                                              eightConnected : false, 
                                              labelProperty : 'label', 
                                              crs : null, 
                                              crsTransform  : null, 
                                              bestEffort  : false, 
                                              maxPixels : 1e13, 
                                              tileScale : 1, 
                                              geometryInNativeProjection  :false
                                            })

Map.addLayer(sample_inside_vec, {color: 'purple'}, 'Sample vector')

Export.table.toAsset({
      collection: sample_inside_vec,
  description: 'mbi_c4_smaller_scope_primary_sample_raw_IDN-poly_v2',
  assetId:'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_smaller_scope_primary_sample_raw_IDN-poly_v2',
  maxVertices: 1e13,
  // priority:,
})