
var asset = 'projects/mapbiomas-indonesia/COLLECTION4/Basic_Class_Col4/04_filters/05c_basic_C4_filter_temporal';
 
var years = [
              2000, 2001, 2002, 
              2003, 2004, 2005, 2006, 2007, 
              2008, 2009, 2010,
];

var integration = ee.Image(asset);

var palettes        = require('users/mapbiomas/modules:Palettes.js');
var mapbiomasPalette = palettes.get('classification7');
        var vis      = {'min': 0, 'max': 62, 'palette': mapbiomasPalette, 'format': 'png'};

var maps = years.map(
    function (year) {

        var imageYear = integration.select('classification_' + String(year));

        var map = ui.Map({
            'style': {
                "border": '1px solid gray'
            }
        });

        map.setControlVisibility({ 'all': false });

        map.add(ui.Label(String(year), {
            'position': 'bottom-left',
            'fontWeight': 'bold',
            "background-color": '#ffffff00',
            "color": '#ff0000'
        }));

        map.addLayer(imageYear, vis, String(year));

        return map;
    }
);

var linker = ui.Map.Linker(maps);

// Add the maps and title to the ui.root.
ui.root.widgets().reset(maps);

ui.root.setLayout(ui.Panel.Layout.Flow('horizontal', true));

maps[0].setCenter(120.48, -2.69, 3);
