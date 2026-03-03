/*
MapBiomas Indonesia Collection 4.0.

        Themes                  : Landcover dynamic - basic class.
        Covered period          : 1988-2024.
        
        Step                    :  04 Filter - Temporal/rules ToA (combined T1-T4).

Date                    : Monday, 2nd June 2025.
*/

//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//General information (to be adjusted)--------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
var palettes        = require('users/mapbiomas/modules:Palettes.js');
var mapbiomasPalette = palettes.get('classification7');
        var vis      = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};
//Asset locations
var dir_output = 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/04_filters/'

//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Loading Boundary Data ----------------------------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//1. MapBiomas Indonesia regions--------------------------------------------------------------------------------------------------------------------------------------------------------
var idn_buff_20km      = ee.FeatureCollection('projects/mapbiomas-indonesia/ANCILLARY_DATA/RBI_250K_IDN_vertex_simplified_polygon_buffer_20km')

//2. Temporal filter T1-T4--------------------------------------------------------------------------------------------------------------------------------------------------------------
var filter_t1     = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/04_filters/05c_basic_C4_filter_temporal_t1')//.filterMetadata('rules', 'equals', 't1').mosaic()
var filter_t2     = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/04_filters/05c_basic_C4_filter_temporal_t2')//.filterMetadata('rules', 'equals', 't2').mosaic()
var filter_t3     = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/04_filters/05c_basic_C4_filter_temporal_t3')//.filterMetadata('rules', 'equals', 't3').mosaic()
var filter_t4     = ee.Image('projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/04_filters/05c_basic_C4_filter_temporal_t4')//.filterMetadata('rules', 'equals', 't4').mosaic()

        var class_1988 = filter_t1.select('classification_1988')
        var class_1989 = filter_t2.select('classification_1989')
        var class_1990 = filter_t2.select('classification_1990')
        var class_1991 = filter_t2.select('classification_1991')
        var class_1992 = filter_t2.select('classification_1992')
        var class_1993 = filter_t2.select('classification_1993')
        var class_1994 = filter_t2.select('classification_1994')
        var class_1995 = filter_t2.select('classification_1995')
        var class_1996 = filter_t2.select('classification_1996')
        var class_1997 = filter_t2.select('classification_1997')
        var class_1998 = filter_t2.select('classification_1998')
        var class_1999 = filter_t2.select('classification_1999')
        var class_2000 = filter_t2.select('classification_2000')
        var class_2001 = filter_t2.select('classification_2001')
        var class_2002 = filter_t2.select('classification_2002')
        var class_2003 = filter_t2.select('classification_2003')
        var class_2004 = filter_t2.select('classification_2004')
        var class_2005 = filter_t2.select('classification_2005')
        var class_2006 = filter_t2.select('classification_2006')
        var class_2007 = filter_t2.select('classification_2007')
        var class_2008 = filter_t2.select('classification_2008')
        var class_2009 = filter_t2.select('classification_2009')
        var class_2010 = filter_t2.select('classification_2010')
        var class_2011 = filter_t2.select('classification_2011')
        var class_2012 = filter_t2.select('classification_2012')
        var class_2013 = filter_t2.select('classification_2013')
        var class_2014 = filter_t2.select('classification_2014')
        var class_2015 = filter_t2.select('classification_2015')
        var class_2016 = filter_t2.select('classification_2016')
        var class_2017 = filter_t2.select('classification_2017')
        var class_2018 = filter_t2.select('classification_2018')
        var class_2019 = filter_t2.select('classification_2019')
        var class_2020 = filter_t2.select('classification_2020')
        var class_2021 = filter_t2.select('classification_2021')
        var class_2022 = filter_t2.select('classification_2022')
        var class_2023 = filter_t3.select('classification_2023')
        var class_2024 = filter_t4.select('classification_2024')

                  var combine_t = class_1988.addBands(class_1989).addBands(class_1990)
                             .addBands(class_1991).addBands(class_1992).addBands(class_1993).addBands(class_1994)
                             .addBands(class_1995).addBands(class_1996).addBands(class_1997).addBands(class_1998).addBands(class_1999)
                             .addBands(class_2000).addBands(class_2001).addBands(class_2002).addBands(class_2003).addBands(class_2004)
                             .addBands(class_2005).addBands(class_2006).addBands(class_2007).addBands(class_2008).addBands(class_2009)
                             .addBands(class_2010).addBands(class_2011).addBands(class_2012).addBands(class_2013).addBands(class_2014)
                             .addBands(class_2015).addBands(class_2016).addBands(class_2017).addBands(class_2018).addBands(class_2019)
                             .addBands(class_2020).addBands(class_2021).addBands(class_2022).addBands(class_2023).addBands(class_2024)
                            // .set('year_start', 1988)
                            // .set('interval', 'annual')
                             .clip(idn_buff_20km)
                             .byte()

print(combine_t)
Map.addLayer(combine_t.select('classification_2022'), vis, 'Classification 2022')

Export.image.toAsset({
    'image': combine_t,
    'description': '05c_basic_C4_filter_temporal',
    'assetId': dir_output+ '05c_basic_C4_filter_temporal',
    'pyramidingPolicy': {
        ".default": "mode"
    },
    'region': geometry,
    'scale': 30,
    'maxPixels': 1e13
})