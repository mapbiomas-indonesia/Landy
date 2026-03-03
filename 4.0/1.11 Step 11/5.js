var palettes        = require('users/mapbiomas/modules:Palettes.js');
  var mapbiomasPalette = palettes.get('classification7');
    var visParams = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};

var year_list = [
            1988, 1989, 1990, 1991, 1992,
            1993, 1994, 1995, 1996, 1997, 
            1998, 1999, 2000, 2001, 2002, 
            2003, 2004, 2005, 2006, 2007, 
            2008, 2009, 2010, 2011, 2012, 
            2013, 2014, 2015, 2016, 2017, 
            2018, 2019, 2020, 2021, 2022, 
            2023, //2024
                 ]

for (var year_id in year_list){
  var year = year_list[year_id]
  
          var image         = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_classify_primary_sample_smaller_scope_v2_'+year)
                                .rename('classification_'+year)
                                .byte()
  // Map.addLayer(image, visParams, 'MBI c4 beta '+year, false)
  
  if (year_id == 0){ var image88a24 = image }  
    else {image88a24 = image88a24.addBands(image) }
}

image88a24   = image88a24.addBands(ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_classify_primary_sample_smaller_scope_v1_1988_2024').select('classification_2024').selfMask()
                                      .mask(ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_scope_smaller_v2').selfMask())
                                      .rename('classification_2024'))

print(image88a24)


Map.addLayer(image88a24.select(35), visParams, 'MBI c4 beta 35', false)
Map.addLayer(image88a24.select(36), visParams, 'MBI c4 beta 36', false)

Export.image.toAsset({
  image: image88a24.selfMask().byte(),
  description: '03a_classify_primary_sample_smaller_scope_v2_1988_2024',
  assetId: 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_classify_primary_sample_smaller_scope_v2_1988_2024',
  region: geometry,
  scale: 30,
  maxPixels: 1e13,
})