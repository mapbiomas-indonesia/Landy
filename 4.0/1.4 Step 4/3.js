var region = 'Region_1';

// Import the MapBiomas palette
var palettes = require('users/mapbiomas/modules:Palettes.js');
  var mapbiomasPalette = palettes.get('classification7');
    var visParams = {min: 0, max: 62, palette: mapbiomasPalette, format: 'png'};

var region_mbi = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/MBI_regions_v4')
                   .filter(ee.Filter.eq('Region_ID', region));

var stable_map = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map')
                   .clip(region_mbi);

// Map.centerObject(region_mbi, 8);
Map.addLayer(stable_map, visParams, 'Stable map', false);

var mask           = ee.Image.constant(1).clip(erase).mask().not()
var stable_revised = stable_map.updateMask(mask);

Map.addLayer(stable_revised, visParams, 'Stable revised');

Export.table.toAsset({
  collection: erase,
  description: 'revised_poligon_'+region,
  assetId: 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/stable_revised_polygon/revised_poligon_'+region,
  maxVertices: 1e13,
})

Export.image.toAsset({
  image: stable_revised,
  description: 'stable_revised_'+region,
  assetId: 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_revised/stable_revised_'+region,
  region: geometry,
  scale: 30,
  maxPixels: 1e13,
})
