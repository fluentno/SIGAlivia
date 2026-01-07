var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM',
    'type': 'base',
    source: new ol.source.OSM()
})
]
});

        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'GoogleRoad_0',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: [new ol.Attribution({html: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>'})],
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });var format_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1 = new ol.format.GeoJSON();
var features_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1 = format_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1.readFeatures(json_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1.addFeatures(features_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1);var lyr_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1, 
                style: style_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1,
    title: '[LapakGIS LapakGIS_Batas_Kecamatan_2024 Polygon25D<br />\
    <img src="styles/legend/LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1_0.png" /> Rendah<br />\
    <img src="styles/legend/LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1_1.png" />  Sedang <br />\
    <img src="styles/legend/LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1_2.png" /> Tinggi<br />'
        });

lyr_GoogleRoad_0.setVisible(true);lyr_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1.setVisible(true);
var layersList = [baseLayer,lyr_GoogleRoad_0,lyr_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1];
lyr_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1.set('fieldAliases', {'Kecamatan': 'Kecamatan', 'HIV 2023': 'HIV 2023', 'HIV 2024': 'HIV 2024', });
lyr_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1.set('fieldImages', {'Kecamatan': 'TextEdit', 'HIV 2023': 'TextEdit', 'HIV 2024': 'TextEdit', });
lyr_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1.set('fieldLabels', {'Kecamatan': 'inline label', 'HIV 2023': 'inline label', 'HIV 2024': 'inline label', });
lyr_LapakGISLapakGIS_Batas_Kecamatan_2024Polygon25D_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});