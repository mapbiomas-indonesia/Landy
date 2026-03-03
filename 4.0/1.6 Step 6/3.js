// // Merge primary and complementary samples, mask to smaller scope, convert to vectors, and export as new primary sample asset
var primary             = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_primary_sample_raw_IDN-poly_v1')
var complement_v1       = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_primary_sample_raw_smaller_scope_IDN-poly_v1')



var merge_all_sample    = primary.merge(complement_v1)
var all_sample_img         = ee.Image(1).clip(merge_all_sample).selfMask()

var smaller_scope_v1    = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_scope_smaller_v1').selfMask()

Map.addLayer(smaller_scope_v1, {palette: 'red'}, 'Smaller scope v1')
Map.addLayer(all_sample_img, {palette: 'yellow'}, 'complement v1')
  
  // Map.addLayer(primary, {color: 'brown'}, 'Sample primary')
  // Map.addLayer(complement_v1, {color: 'pink'}, 'Sample comp v1')
  // Map.addLayer(complement_v2, {color: 'blue'}, 'Sample comp v2')
  
  
var merge               = all_sample_img.selfMask().addBands(smaller_scope_v1.multiply(2).selfMask()).reduce(ee.Reducer.sum())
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
  description: 'mbi_c4_smaller_scope_primary_sample_raw_IDN-poly_v1',
  assetId:'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_smaller_scope_primary_sample_raw_IDN-poly_v1',
  maxVertices: 1e13,
  // priority:,
})