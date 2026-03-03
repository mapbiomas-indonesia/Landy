// 7.1 checking and comparing result (classification in smaller scope v1) :
var year = 1991
var region = 'Region_6' //Bali nusa region in mapbiomas indonesia

var regions  = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/MBI_regions_v4_main_island_v2');
var selectedRegion = regions.filter(ee.Filter.eq('Region_ID', region));
var region1 = typeof (userRegion) !== 'undefined' ? userRegion : selectedRegion;

// Load your classification images
var img1 = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_classify_primary_sample_island/03a_mbi_c4_basic_primary_sample_smaller_scope_island_'+region+'_v1_'+year+'_a');
var img2 = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_classify_primary_sample_island/03a_mbi_c4_basic_primary_sample_smaller_scope_island_'+region+'_v1_'+year+'_b');
var img3 = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_classify_primary_sample_island/03a_mbi_c4_basic_primary_sample_smaller_scope_island_'+region+'_v1_'+year+'_c');
var img4 = ee.ImageCollection('projects/mapbiomas-indonesia/MOSAICS/Landsat_SR_C3')
                          .filter(ee.Filter.eq('year_id', year))
                          .mosaic()
                          .mask(ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_scope_smaller_v1').selfMask())
                          .clip(region1)

var palettes        = require('users/mapbiomas/modules:Palettes.js');
  var mapbiomasPalette = palettes.get('classification7');
    var visParams = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};

  var map1 = ui.Map();
  map1.add(ui.Label('Classification A'));
  map1.addLayer(img1, visParams, 'Image A');

    var map2 = ui.Map();
    map2.add(ui.Label('Classification B'));
    map2.addLayer(img2, visParams, 'Image B');

      var map3 = ui.Map();
      map3.add(ui.Label('Classification C'));
      map3.addLayer(img3, visParams, 'Image C');

        var map4 = ui.Map();
        map4.add(ui.Label('Landsat'));
        map4.addLayer(img4, {'bands': ['median_swir1', 'median_nir', 'median_red'], 'min': 91.42, 'max': 4479.58, 'gamma': 1}, 'Landsat');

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
