/*
MBI collection 4.0 beta 2

    Source        :  
                    1. 03a_mbi_c4_stable_map_revised_v1 
                    2. 03a_mbi_c4_stable_map_v2
                    3. 03a_mbi_c4_stable_map_v3
                    4. 03a_classify_primary_sample_smaller_scope_v2_1988_2024

    Date          : Thursday, 26 June 2025
*/

var palettes        = require('users/mapbiomas/modules:Palettes.js');
  var mapbiomasPalette = palettes.get('classification7');
    var visParams = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};

//1. Merging stable map
var stable_map            = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_v3').selfMask()
                              .blend(ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_v2').selfMask())                             
                              .blend(ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_mbi_c4_stable_map_revised_v1').selfMask())
                              .byte()

Map.addLayer(stable_map, visParams, 'Stable Map')

//2. Most recent classification
var classification        = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03a_classify_primary_sample_smaller_scope_v2_1988_2024').selfMask()
    print(classification, {}, 'classification')

//3. Merging classification with stable map 
var year_list = [
            1988, 1989, 1990, 1991, 1992,
            1993, 1994, 1995, 1996, 1997, 
            1998, 1999, 2000, 2001, 2002, 
            2003, 2004, 2005, 2006, 2007, 
            2008, 2009, 2010, 2011, 2012, 
            2013, 2014, 2015, 2016, 2017, 
            2018, 2019, 2020, 2021, 2022, 
            2023, 2024
                 ]

for (var year_id in year_list){
  var year = year_list[year_id]

      var image             = classification.select('classification_'+year).selfMask()
                                            .blend(stable_map.selfMask())
                                            .rename('classification_'+year)
                                            .byte()
        
        Map.addLayer(image, visParams, 'MBI c4 beta '+year, false)
        
  if (year_id == 0){ var image88a24 = image }  
    else {image88a24 = image88a24.addBands(image) }
}

print(image88a24, {}, 'MBI collection beta 2')

Export.image.toAsset({
  image: image88a24.selfMask().byte(),
  description: '07a_mbi_c4_basic_classes_beta_2',
  assetId: 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/05_basic_class_result/07a_mbi_c4_basic_classes_beta_2',
  region: geometry,
  scale: 30,
  maxPixels: 1e13,
})