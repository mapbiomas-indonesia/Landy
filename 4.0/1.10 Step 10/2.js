// Merging complementary sample trained v2
/*
MapBiomas Indonesia Collection 4.0.

        Themes                  : Landcover dynamic - basic class.
        Covered period          : 1988-2024.
        
        Step                    : Merging primary sample trained.

Date                    : Saturday, 17th May 2025.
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

for (var year_id in year_list){
  var year = year_list[year_id]
      
      var files_list_point = [
        
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_1-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_2-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_3-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_4-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_5-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_6-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_7-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_8-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_9-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_10-points_v2_'+year,
        
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_11-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_12-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_13-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_14-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_15-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_16-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_17-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_18-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_19-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_20-points_v2_'+year,
        
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_21-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_22-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_23-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_24-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_25-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_26-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_27-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_28-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_29-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_30-points_v2_'+year,
        
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_31-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_32-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_33-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_34-points_v2_'+year,
        'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_smaller_scope_Region_35-points_v2_'+year,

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
        description : 'mbi_c4_complementary_sample_trained_smaller_scope_IDN-points_v2_'+year,
        assetId     : 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_complementary_sample_trained_smaller_scope_IDN-points_v2_'+year,
        maxVertices : 1e12, 
      })
}



