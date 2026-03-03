// // Combine the primary and supplementary sample points for each year in Region_1, refine to a smaller extent, and export as an asset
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
var region          = 'Region_1' //Sumatera Region in Mapbiomas Indonesia (AOI)

var mbi_region      = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/MBI_regions_v4_main_island_v2')
                        .filterMetadata('Region_ID', 'equals', region)

var scope           = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01a_primary_sample_raw/mbi_c4_smaller_scope_primary_sample_raw_IDN-poly_v1')

var limit           = scope.filterBounds(mbi_region)

for (var year_id in year_list){
  var year = year_list[year_id]
  
    var primary_point         = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_IDN-points_v1_'+year) 
                                  // .filterBounds(limit)
    var comp_point_v1         = ee.FeatureCollection('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_complementary_sample_trained_smaller_scope_IDN-points_v1_'+year)
                                  // .filterBounds(limit)

  var merge                 = primary_point.merge(comp_point_v1)
                                          .filterBounds(limit)
  
  Map.addLayer(merge, {}, 'Point_'+year, false)
  
  print(merge.size())
        Export.table.toAsset({
        collection  : merge, 
        description : 'mbi_c4_primary_sample_trained_scope_smaller_'+region+'-points_v1_'+year,
        assetId     : 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/02_sample/01_primary_sample/01b_primary_sample_trained/mbi_c4_primary_sample_trained_scope_smaller_'+region+'-points_v1_'+year,
        maxVertices : 1e12, 
      })
  
  
}