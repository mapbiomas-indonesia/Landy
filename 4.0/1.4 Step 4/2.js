var year = 1989
var region = 'Region_1' //Sumatera region in mapbiomas

var regions  = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/MBI_regions_v4_main_island');
var selectedRegion = regions.filter(ee.Filter.eq('Region_ID', region));
var region1 = typeof (userRegion) !== 'undefined' ? userRegion : selectedRegion;

// Load your classification images
var img1 = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_30_freq');
var img2 = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_33_freq');
var img3 = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_35_freq');
var img4 = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_37_freq');

// Create a Linked Multi-Map UI to Compare Stable Map Frequencies
var palettes        = require('users/mapbiomas/modules:Palettes.js');
  var mapbiomasPalette = palettes.get('classification7');
    var visParams = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};

  var map1 = ui.Map();
  map1.add(ui.Label('Stable 30 Freq'));
  map1.addLayer(img1, visParams, 'Stable 30 Freq');

    var map2 = ui.Map();
    map2.add(ui.Label('Stable 33 Freq'));
    map2.addLayer(img2, visParams, 'Stable 33 Freq');

      var map3 = ui.Map();
      map3.add(ui.Label('Stable 35 Freq'));
      map3.addLayer(img3, visParams, 'Stable 35 Freq');

        var map4 = ui.Map();
        map4.add(ui.Label('Stable 37 Freq'));
        map4.addLayer(img4, visParams, 'Stable 37 Freq');

var linker = ui.Map.Linker([map1, map2, map3, map4]);

map1.setControlVisibility({zoomControl: true, scaleControl: true});
  map2.setControlVisibility({zoomControl: false, scaleControl: false});
    map3.setControlVisibility({zoomControl: false, scaleControl: false});
      map4.setControlVisibility({zoomControl: false, scaleControl: false});

map1.setCenter(114.82569294952248,0.15950918243764217)

var mapRow = ui.Panel([map1, map2, map3, map4], ui.Panel.Layout.Flow('horizontal'), {stretch: 'both'});

var title = ui.Label('MapBiomas Classification Comparison', {
  stretch: 'horizontal',
  textAlign: 'center',
  fontWeight: 'bold',
  fontSize: '20px'
});

// Reset the UI root to show only your maps and title
ui.root.widgets().reset([title, mapRow]);
ui.root.setLayout(ui.Panel.Layout.Flow('vertical'));
