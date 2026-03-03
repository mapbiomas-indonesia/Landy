// Detect and export inconsistent areas in smaller_scope_v2 based on class and change thresholds
// Load smaller_scope_v2 and calculate per-pixel number of classes and number of changes for 1988–2024
var smaller_scope_v2      = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_scope_smaller_v2').selfMask()

var num_classes           = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/number_of_classes_88_24_v2').selfMask().mask(smaller_scope_v2)
var num_changes           = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/number_of_changes_88_24_v2').selfMask().mask(smaller_scope_v2)

Map.addLayer(smaller_scope_v2, {palette: 'grey'}, 'Smaller scope v2')
  // Map.addLayer(num_classes, {min: 1, max: 5, palette: ['blue', 'purple', 'violet', 'cyan', 'red']}, 'Number of classes')
  //   Map.addLayer(num_changes, {min: 1, max: 37, palette: ['green', 'yellow', 'orange', 'red', 'brown']}, 'Number of change')


var num_classes_gte_4     = num_classes.gte(4).selfMask()
var num_changes_gte_6     = num_changes.gte(6).selfMask()
  Map.addLayer(num_classes_gte_4, {palette: 'red'}, 'Number of classes - more than 4 classes')
    Map.addLayer(num_changes_gte_6, {palette: 'orange'}, 'Number of changes - more than 6 change')

var inconsistent          = num_classes_gte_4.selfMask().blend(num_changes_gte_6.selfMask())
  Map.addLayer(inconsistent, {palette: 'purple'}, 'Inconsistent smaller scope v2')

Export.image.toAsset({
  image: inconsistent.selfMask().byte(),
  description: '03d_mbi_c4_inconsistent_scope_smaller_v2',
  assetId: 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03d_mbi_c4_inconsistent_scope_smaller_v2',
  region: geometry,
  scale: 30,
  maxPixels: 1e13,
})
