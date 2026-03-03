// var year_list  = [
//                         1988, 1989, 1990, 1991, 1992,
//                         1993, 1994, 1995, 1996, 1997, 
//                         1998, 1999, 2000, 2001, 2002, 
//                         2003, 2004, 2005, 2006, 2007, 
//                         2008, 2009, 2010, 2011, 2012, 
//                         2013, 2014, 2015, 2016, 2017, 
//                         2018, 2019, 2020, 2021, 2022, 
//                         2023, 2024
//                       ]

// for(var year_id in year_list){
//   var year = year_list[year_id]
  
//       var c4_agriculture      = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/05_basic_class_result/06a_mbi_c4_basic_classes_v4')
//                                   .select('classification_'+year)
//                                   .eq(21)
//                                   .byte()
      
//       var mosaics             = ee.ImageCollection('projects/mapbiomas-indonesia/MOSAICS/Landsat_SR_C3')
//                                   .filter(ee.Filter.eq('year_id', year))
//                                   .mosaic()
//                                   .clip(ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/RBI_250K_IDN_vertex_simplified_polygon_buffer_20km'))
      

//       // Map.addLayer(mosaics, vis_landsat, 'Landsat '+year, false)
//       // Map.addLayer(c4, vis, 'Basic C4 '+year, false)

//   if (year_id == 0){ var max_agricultuture = c4_agriculture }  
//     else {max_agricultuture = max_agricultuture.blend(c4_agriculture) }
// }

//   Map.addLayer(max_agricultuture.selfMask(), {palette: 'yellow'}, 'Max estimation agriculture')
  
// Export.image.toAsset({
//   image       : max_agricultuture.byte(), 
//   description : '03h_mbi_c4_max_agriculture_IDN', 
//   assetId     : 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03h_mbi_c4_max_agriculture_IDN', 
//   region      : geometry, 
//   scale       : 30,
//   maxPixels   : 1e13
// })

var max_agriculture       = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03h_mbi_c4_max_agriculture_IDN').selfMask()
  Map.addLayer(max_agriculture.selfMask(), {palette: 'yellow'}, 'Max estimation agriculture')

var non_agriculture_v1    = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03h_mbi_c4_non_agriculture_revised_IDN').selfMask()
  Map.addLayer(non_agriculture_v1, {palette: 'purple'}, 'Non agriculture v1')

var peat_moa              = ee.FeatureCollection('users/agekridalaksana/Peatland/Indonesia_peatlands_MoA_diss_kedalaman')
                              .filter(ee.Filter.inList('KODE', ['D3', 'D4']))
  Map.addLayer(peat_moa, {color : 'brown'}, 'Peat MoA')

var tn                    = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/VECTOR/conservation_forest')
                              .filterMetadata('f_type3_id', 'equals', 'Taman Nasional')
  Map.addLayer(tn, {color: 'green'}, 'Taman Nasional')


var tn_raster             = ee.Image(1).clip(tn).byte()
var add_raster            = ee.Image(1).clip(add).byte()
var erase_raster          = ee.Image(2).clip(erase).byte()

var merge                 = non_agriculture_v1.blend(tn_raster).blend(add_raster)
  var overlay             = merge.selfMask().addBands(erase_raster).reduce(ee.Reducer.sum())
    var non_agriculture_v2  = ee.Image(0).where(overlay.eq(1), 1).byte()
    
    Map.addLayer(non_agriculture_v2.selfMask(), {palette: 'purple'}, 'non_agriculture_v2')

Export.image.toAsset({
  image       : non_agriculture_v2.byte(), 
  description : '03h_mbi_c4_non_agriculture_revised_IDN_v2', 
  assetId     : 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/03_classification/03h_mbi_c4_non_agriculture_revised_IDN_v2', 
  region      : geometry, 
  scale       : 30,
  maxPixels   : 1e13
})