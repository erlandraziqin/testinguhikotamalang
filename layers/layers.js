var wms_layers = [];

var format_Sungai_0 = new ol.format.GeoJSON();
var features_Sungai_0 = format_Sungai_0.readFeatures(json_Sungai_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_0.addFeatures(features_Sungai_0);
var lyr_Sungai_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_0, 
                style: style_Sungai_0,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_0.png" /> Sungai'
            });
var format_Jalan_1 = new ol.format.GeoJSON();
var features_Jalan_1 = format_Jalan_1.readFeatures(json_Jalan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_1.addFeatures(features_Jalan_1);
var lyr_Jalan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_1, 
                style: style_Jalan_1,
                popuplayertitle: 'Jalan',
                interactive: true,
                title: '<img src="styles/legend/Jalan_1.png" /> Jalan'
            });
var format_NormalizedDifferenceVegetationIndex_2 = new ol.format.GeoJSON();
var features_NormalizedDifferenceVegetationIndex_2 = format_NormalizedDifferenceVegetationIndex_2.readFeatures(json_NormalizedDifferenceVegetationIndex_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NormalizedDifferenceVegetationIndex_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NormalizedDifferenceVegetationIndex_2.addFeatures(features_NormalizedDifferenceVegetationIndex_2);
var lyr_NormalizedDifferenceVegetationIndex_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NormalizedDifferenceVegetationIndex_2, 
                style: style_NormalizedDifferenceVegetationIndex_2,
                popuplayertitle: 'Normalized Difference Vegetation Index',
                interactive: true,
    title: 'Normalized Difference Vegetation Index<br />\
    <img src="styles/legend/NormalizedDifferenceVegetationIndex_2_0.png" /> 1 - 1<br />\
    <img src="styles/legend/NormalizedDifferenceVegetationIndex_2_1.png" /> 1 - 2<br />\
    <img src="styles/legend/NormalizedDifferenceVegetationIndex_2_2.png" /> 2 - 3<br />\
    <img src="styles/legend/NormalizedDifferenceVegetationIndex_2_3.png" /> 3 - 4<br />\
    <img src="styles/legend/NormalizedDifferenceVegetationIndex_2_4.png" /> 4 - 6<br />' });
var format_BatasKelurahanKotaMalang_3 = new ol.format.GeoJSON();
var features_BatasKelurahanKotaMalang_3 = format_BatasKelurahanKotaMalang_3.readFeatures(json_BatasKelurahanKotaMalang_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKelurahanKotaMalang_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKelurahanKotaMalang_3.addFeatures(features_BatasKelurahanKotaMalang_3);
var lyr_BatasKelurahanKotaMalang_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKelurahanKotaMalang_3, 
                style: style_BatasKelurahanKotaMalang_3,
                popuplayertitle: 'Batas Kelurahan Kota Malang',
                interactive: true,
                title: '<img src="styles/legend/BatasKelurahanKotaMalang_3.png" /> Batas Kelurahan Kota Malang'
            });
var format_BatasKecamatanKotaMalang_4 = new ol.format.GeoJSON();
var features_BatasKecamatanKotaMalang_4 = format_BatasKecamatanKotaMalang_4.readFeatures(json_BatasKecamatanKotaMalang_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatanKotaMalang_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatanKotaMalang_4.addFeatures(features_BatasKecamatanKotaMalang_4);
var lyr_BatasKecamatanKotaMalang_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatanKotaMalang_4, 
                style: style_BatasKecamatanKotaMalang_4,
                popuplayertitle: 'Batas Kecamatan Kota Malang',
                interactive: true,
                title: '<img src="styles/legend/BatasKecamatanKotaMalang_4.png" /> Batas Kecamatan Kota Malang'
            });
var format_BatasAdministrasiKotaMalang_5 = new ol.format.GeoJSON();
var features_BatasAdministrasiKotaMalang_5 = format_BatasAdministrasiKotaMalang_5.readFeatures(json_BatasAdministrasiKotaMalang_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiKotaMalang_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiKotaMalang_5.addFeatures(features_BatasAdministrasiKotaMalang_5);
var lyr_BatasAdministrasiKotaMalang_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiKotaMalang_5, 
                style: style_BatasAdministrasiKotaMalang_5,
                popuplayertitle: 'Batas Administrasi Kota Malang',
                interactive: true,
                title: '<img src="styles/legend/BatasAdministrasiKotaMalang_5.png" /> Batas Administrasi Kota Malang'
            });

lyr_Sungai_0.setVisible(true);lyr_Jalan_1.setVisible(true);lyr_NormalizedDifferenceVegetationIndex_2.setVisible(true);lyr_BatasKelurahanKotaMalang_3.setVisible(true);lyr_BatasKecamatanKotaMalang_4.setVisible(true);lyr_BatasAdministrasiKotaMalang_5.setVisible(true);
var layersList = [lyr_Sungai_0,lyr_Jalan_1,lyr_NormalizedDifferenceVegetationIndex_2,lyr_BatasKelurahanKotaMalang_3,lyr_BatasKecamatanKotaMalang_4,lyr_BatasAdministrasiKotaMalang_5];
lyr_Sungai_0.set('fieldAliases', {'Sumber': 'Sumber', 'Tahun': 'Tahun', 'GL': 'GL', 'Tutupan_1': 'Tutupan_1', 'Luas_Ha': 'Luas_Ha', });
lyr_Jalan_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Nama_Jalan': 'Nama_Jalan', 'Fungsi': 'Fungsi', 'Sumber': 'Sumber', 'Jenis': 'Jenis', 'Shape_Leng': 'Shape_Leng', });
lyr_NormalizedDifferenceVegetationIndex_2.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', });
lyr_BatasKelurahanKotaMalang_3.set('fieldAliases', {'KELURAHAN': 'KELURAHAN', 'KECAMATAN': 'KECAMATAN', });
lyr_BatasKecamatanKotaMalang_4.set('fieldAliases', {'Id': 'Id', 'Kecamatan': 'Kecamatan', 'Luas': 'Luas', });
lyr_BatasAdministrasiKotaMalang_5.set('fieldAliases', {'Id': 'Id', 'Luas': 'Luas', });
lyr_Sungai_0.set('fieldImages', {'Sumber': 'TextEdit', 'Tahun': 'TextEdit', 'GL': 'TextEdit', 'Tutupan_1': 'TextEdit', 'Luas_Ha': 'TextEdit', });
lyr_Jalan_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'Nama_Jalan': 'TextEdit', 'Fungsi': 'TextEdit', 'Sumber': 'TextEdit', 'Jenis': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_NormalizedDifferenceVegetationIndex_2.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', });
lyr_BatasKelurahanKotaMalang_3.set('fieldImages', {'KELURAHAN': 'TextEdit', 'KECAMATAN': 'TextEdit', });
lyr_BatasKecamatanKotaMalang_4.set('fieldImages', {'Id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Luas': 'TextEdit', });
lyr_BatasAdministrasiKotaMalang_5.set('fieldImages', {'Id': 'TextEdit', 'Luas': 'TextEdit', });
lyr_Sungai_0.set('fieldLabels', {'Sumber': 'hidden field', 'Tahun': 'hidden field', 'GL': 'hidden field', 'Tutupan_1': 'no label', 'Luas_Ha': 'hidden field', });
lyr_Jalan_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'Nama_Jalan': 'no label', 'Fungsi': 'no label', 'Sumber': 'hidden field', 'Jenis': 'hidden field', 'Shape_Leng': 'hidden field', });
lyr_NormalizedDifferenceVegetationIndex_2.set('fieldLabels', {'Id': 'hidden field', 'gridcode': 'no label', });
lyr_BatasKelurahanKotaMalang_3.set('fieldLabels', {'KELURAHAN': 'no label', 'KECAMATAN': 'no label', });
lyr_BatasKecamatanKotaMalang_4.set('fieldLabels', {'Id': 'hidden field', 'Kecamatan': 'no label', 'Luas': 'no label', });
lyr_BatasAdministrasiKotaMalang_5.set('fieldLabels', {'Id': 'hidden field', 'Luas': 'no label', });
lyr_BatasAdministrasiKotaMalang_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});