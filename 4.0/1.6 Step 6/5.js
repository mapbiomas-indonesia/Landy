/*
MapBiomas Indonesia Collection 4.0.

        Themes                  : Landcover dynamic - basic class.
        Covered period          : 1988-2024.
        
        Step                    : 6.5. Merging point samples for smaller scope v1 (IDN)

Date                    : Thrusday, 19th June 2025.
*/

//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Merging raw sample points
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
//Annual List of Key Sample Point Assets for Several Regions, as an example below is the mapbiomas asset.
for (var year_id in year_list){
  var year = year_list[year_id]
      
      var files_list_point = [
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_scope_smaller_Region_1-points_v1_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_scope_smaller_Region_2-points_v1_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_scope_smaller_Region_3-points_v1_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_scope_smaller_Region_4-points_v1_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_scope_smaller_Region_5-points_v1_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_scope_smaller_Region_6-points_v1_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_scope_smaller_Region_7-points_v1_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_scope_smaller_Region_8-points_v1_'+year,
        

        ]
      
      var sample_collection_point = ee.FeatureCollection([])
      
      for (var file_id in files_list_point){
        var file_point = files_list_point[file_id];
        sample_collection_point = sample_collection_point.merge(ee.FeatureCollection(file_point)).filterBounds(geometry)
      }
      
      var totalSample_point = sample_collection_point
      
      print(totalSample_point.size(), 'total sample '+year)
      
      Map.addLayer(totalSample_point.limit(1000), {}, 'sample '+year)
      
      Export.table.toAsset({
        collection  : totalSample_point, 
        description : 'mbi_c4_primary_sample_trained_scope_smaller_IDN-points_v1_'+year,
        assetId     : 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_scope_smaller_IDN-points_v1_'+year,
        maxVertices : 1e12, 
      })
}



