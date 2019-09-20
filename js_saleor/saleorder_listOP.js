function sortDesCUS(a, b){
  var aName = a.customername.toLowerCase();
  var bName = b.customername.toLowerCase();
  return ((aName < bName) ? -1 : ((aName > bName) ? 1 : 0));
}
function sortEnhCUS(a, b){
  var aName = a.customername.toLowerCase();
  var bName = b.customername.toLowerCase();
  return ((bName < aName) ? -1 : ((bName > aName) ? 1 : 0));
}
////////////////////////////////////////////////////////////////////////
function sortDesPO(a, b){
  var aName = a.ponumber.toLowerCase();
  var bName = b.ponumber.toLowerCase();
  return ((aName < bName) ? -1 : ((aName > bName) ? 1 : 0));
}
function sortEnhPO(a, b){
  var aName = a.ponumber.toLowerCase();
  var bName = b.ponumber.toLowerCase();
  return ((bName < aName) ? -1 : ((bName > aName) ? 1 : 0));
}
////////////////////////////////////////////////////////////////////////
function sortDesSO(a, b){
  var aName = a.sonumber.toLowerCase();
  var bName = b.sonumber.toLowerCase();
  return ((aName < bName) ? -1 : ((aName > bName) ? 1 : 0));
}
function sortEnhSO(a, b){
  var aName = a.sonumber.toLowerCase();
  var bName = b.sonumber.toLowerCase();
  return ((bName < aName) ? -1 : ((bName > aName) ? 1 : 0));
}
////////////////////////////////////////////////////////////////////////
function sortDesBN(a, b){
  var aName = a.brand.toLowerCase();
  var bName = b.brand.toLowerCase();
  return ((aName < bName) ? -1 : ((aName > bName) ? 1 : 0));
}
function sortEnhBN(a, b){
  var aName = a.brand.toLowerCase();
  var bName = b.brand.toLowerCase();
  return ((bName < aName) ? -1 : ((bName > aName) ? 1 : 0));
}
////////////////////////////////////////////////////////////////////////
function sortDesPR(a, b){
  var aName = a.sku_productcode.toLowerCase();
  var bName = b.sku_productcode.toLowerCase();
  return ((aName < bName) ? -1 : ((aName > bName) ? 1 : 0));
}
function sortEnhPR(a, b){
  var aName = a.sku_productcode.toLowerCase();
  var bName = b.sku_productcode.toLowerCase();
  return ((bName < aName) ? -1 : ((bName > aName) ? 1 : 0));
}
////////////////////////////////////////////////////////////////////////
function sortDesQT(a, b){
  var aName = parseFloat(a.qty);
  var bName = parseFloat(b.qty);
  return ((aName < bName) ? -1 : ((aName > bName) ? 1 : 0));
}
function sortEnhQT(a, b){
  var aName = parseFloat(a.qty);
  var bName = parseFloat(b.qty);
  return ((bName < aName) ? -1 : ((bName > aName) ? 1 : 0));
}
////////////////////////////////////////////////////////////////////////
function sortDesCS(a, b){
  var aName = a.cansize.toLowerCase();
  var bName = b.cansize.toLowerCase();
  return ((aName < bName) ? -1 : ((aName > bName) ? 1 : 0));
}
function sortEnhCS(a, b){
  var aName = a.cansize.toLowerCase();
  var bName = b.cansize.toLowerCase();
  return ((bName < aName) ? -1 : ((bName > aName) ? 1 : 0));
}
////////////////////////////////////////////////////////////////////////
function sortDesDV(a, b){
  const [dayA, monthA, yearA] = a.deliverydate.split("/");
  const [dayB, monthB, yearB] = b.deliverydate.split("/");

  return new Date(yearA, monthA - 1, dayA) - new Date(yearB, monthB - 1, dayB);
}
function sortEnhDV(a, b){
  const [dayA, monthA, yearA] = a.deliverydate.split("/");
  const [dayB, monthB, yearB] = b.deliverydate.split("/");

  return new Date(yearB, monthB - 1, dayB) - new Date(yearA, monthA - 1, dayA);
}

$(document).ready(function() {

    $('body').on('click', '#liscust', function() {
      var myval = $('#Main #liscust').attr("Arra");

      if (myval == 'Des') {
        $('#Main #liscust').attr('Arra', 'Enh');
        dawad = globalsort.sort(sortDesCUS);
      }else {
        $('#Main #liscust').attr('Arra', 'Des');
        dawad = globalsort.sort(sortEnhCUS);
      }

      $("#Main .saletabreset").remove();
      for (i = 0; i < dawad.length; i++) {
        $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
            '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].customername + '   </div>' +
            '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].ponumber + '   </div>' +
            '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sonumber + '   </div>' +
            '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + dawad[i].brand + '   </div>' +
            '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sku_productcode + '   </div>' +
            '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].qty + '   </div>' +
            '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].cansize + '   </div>' +
            '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].deliverydate + '   </div>    ' +
          '</div>'));
      };
    });

    $('body').on('click', '#lispo', function() {
      var myval = $('#Main #lispo').attr("Arra");

      if (myval == 'Des') {
        $('#Main #lispo').attr('Arra', 'Enh');
        dawad = globalsort.sort(sortDesPO);
      }else {
        $('#Main #lispo').attr('Arra', 'Des');
        dawad = globalsort.sort(sortEnhPO);
      }

      $("#Main .saletabreset").remove();
      for (i = 0; i < dawad.length; i++) {
        $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
            '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].customername + '   </div>' +
            '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].ponumber + '   </div>' +
            '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sonumber + '   </div>' +
            '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + dawad[i].brand + '   </div>' +
            '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sku_productcode + '   </div>' +
            '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].qty + '   </div>' +
            '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].cansize + '   </div>' +
            '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].deliverydate + '   </div>    ' +
          '</div>'));
      };
    });

    $('body').on('click', '#lisso', function() {
      var myval = $('#Main #lisso').attr("Arra");

      if (myval == 'Des') {
        $('#Main #lisso').attr('Arra', 'Enh');
        dawad = globalsort.sort(sortDesSO);
      }else {
        $('#Main #lisso').attr('Arra', 'Des');
        dawad = globalsort.sort(sortEnhSO);
      }

      $("#Main .saletabreset").remove();
      for (i = 0; i < dawad.length; i++) {
        $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
            '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].customername + '   </div>' +
            '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].ponumber + '   </div>' +
            '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sonumber + '   </div>' +
            '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + dawad[i].brand + '   </div>' +
            '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sku_productcode + '   </div>' +
            '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].qty + '   </div>' +
            '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].cansize + '   </div>' +
            '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].deliverydate + '   </div>    ' +
          '</div>'));
      };
    });

    $('body').on('click', '#lisbrn', function() {
      var myval = $('#Main #lisbrn').attr("Arra");

      if (myval == 'Des') {
        $('#Main #lisbrn').attr('Arra', 'Enh');
        dawad = globalsort.sort(sortDesBN);
      }else {
        $('#Main #lisbrn').attr('Arra', 'Des');
        dawad = globalsort.sort(sortEnhBN);
      }

      $("#Main .saletabreset").remove();
      for (i = 0; i < dawad.length; i++) {
        $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
            '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].customername + '   </div>' +
            '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].ponumber + '   </div>' +
            '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sonumber + '   </div>' +
            '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + dawad[i].brand + '   </div>' +
            '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sku_productcode + '   </div>' +
            '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].qty + '   </div>' +
            '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].cansize + '   </div>' +
            '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].deliverydate + '   </div>    ' +
          '</div>'));
      };
    });

    $('body').on('click', '#lispro', function() {
      var myval = $('#Main #lispro').attr("Arra");

      if (myval == 'Des') {
        $('#Main #lispro').attr('Arra', 'Enh');
        dawad = globalsort.sort(sortDesPR);
      }else {
        $('#Main #lispro').attr('Arra', 'Des');
        dawad = globalsort.sort(sortEnhPR);
      }

      $("#Main .saletabreset").remove();
      for (i = 0; i < dawad.length; i++) {
        $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
            '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].customername + '   </div>' +
            '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].ponumber + '   </div>' +
            '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sonumber + '   </div>' +
            '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + dawad[i].brand + '   </div>' +
            '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sku_productcode + '   </div>' +
            '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].qty + '   </div>' +
            '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].cansize + '   </div>' +
            '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].deliverydate + '   </div>    ' +
          '</div>'));
      };
    });

    $('body').on('click', '#lisqty', function() {
      var myval = $('#Main #lisqty').attr("Arra");

      if (myval == 'Des') {
        $('#Main #lisqty').attr('Arra', 'Enh');
        dawad = globalsort.sort(sortDesQT);
      }else {
        $('#Main #lisqty').attr('Arra', 'Des');
        dawad = globalsort.sort(sortEnhQT);
      }

      $("#Main .saletabreset").remove();
      for (i = 0; i < dawad.length; i++) {
        $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
            '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].customername + '   </div>' +
            '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].ponumber + '   </div>' +
            '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sonumber + '   </div>' +
            '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + dawad[i].brand + '   </div>' +
            '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sku_productcode + '   </div>' +
            '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].qty + '   </div>' +
            '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].cansize + '   </div>' +
            '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].deliverydate + '   </div>    ' +
          '</div>'));
      };
    });

    $('body').on('click', '#liscan', function() {
      var myval = $('#Main #liscan').attr("Arra");

      if (myval == 'Des') {
        $('#Main #liscan').attr('Arra', 'Enh');
        dawad = globalsort.sort(sortDesCS);
      }else {
        $('#Main #liscan').attr('Arra', 'Des');
        dawad = globalsort.sort(sortEnhCS);
      }

      $("#Main .saletabreset").remove();
      for (i = 0; i < dawad.length; i++) {
        $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
            '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].customername + '   </div>' +
            '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].ponumber + '   </div>' +
            '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sonumber + '   </div>' +
            '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + dawad[i].brand + '   </div>' +
            '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sku_productcode + '   </div>' +
            '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].qty + '   </div>' +
            '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].cansize + '   </div>' +
            '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].deliverydate + '   </div>    ' +
          '</div>'));
      };
    });

    $('body').on('click', '#lisdlv', function() {
      var myval = $('#Main #lisdlv').attr("Arra");

      if (myval == 'Des') {
        $('#Main #lisdlv').attr('Arra', 'Enh');
        dawad = globalsort.sort(sortDesDV);
      }else {
        $('#Main #lisdlv').attr('Arra', 'Des');
        dawad = globalsort.sort(sortEnhDV);
      }

      $("#Main .saletabreset").remove();
      for (i = 0; i < dawad.length; i++) {
        $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
            '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].customername + '   </div>' +
            '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].ponumber + '   </div>' +
            '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sonumber + '   </div>' +
            '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + dawad[i].brand + '   </div>' +
            '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].sku_productcode + '   </div>' +
            '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].qty + '   </div>' +
            '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].cansize + '   </div>' +
            '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + dawad[i].deliverydate + '   </div>    ' +
          '</div>'));
      };
    });

    $('body').on('click', '#lissearch', function() {
      $("#lissearchfame").append($('<div id="lissearchpad" style="z-index:4; height:200px; width: 1000px; position: absolute;">' +
      '<div class="searchbar searchbar0" style="z-index:5; right:300px; background:white; position:absolute; width:400px; height:200px;">' +
          '<div class="XRR10" style="z-index:7; position: absolute; width:100%; height:100%;">' +
            '<select class="" style="width: 100%; font-size: 14px; padding: 5px; margin: 0px 0px 0px 0px" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();">' +
              '<option value="BK"> ----- Choose Search Method ----- </option>' +
              '<option value="CU">Search By Customer Name</option>' +
              '<option value="PO">Search By Purchase Order Number</option>' +
              '<option value="SO">Search By Sale Order Number</option>' +
              '<option value="BR">Search By Brand</option>' +
              '<option value="SKU">Search By SKU</option>' +
              '<option value="QT">Search By QTY</option>' +
              '<option value="CS">Search By Can Size</option>' +
              '<option value="DV">Search By Delivery Date</option>' +
            '</select>' +
          '</div>' +
      '</div></div>'
      ));
      $('.searchbar ').draggable();
    });

    $('body').on('click', '.searchbar .XRR10 option', function() {
      if ($('.searchbar .XRR10 option:selected').val() == "CU") {
          $(".searchbar").addClass("searchbar0");
          $(".searchbar").removeClass("searchbar1");

          $("#Main .XRR2, .XRR3, .XRR5, .XRR20, .XRR40").remove();
          $(".searchbar").append($('' +
            '<div class="XRR20" style="z-index:5; position: absolute; width:100%; height:100%;">' +
                '<div class="YRR1" align="center" style="">  </div>' +
                '<div class="YRR2" align="right" style="line-height: 30px; padding-right:10px;"> Customer Name  </div>' +
                '<div class="YRR3" align="center" style="width:100%;">' +
                  '<input class="" style="width: 90%; text-align:center; margin: 0 auto;" type="text" name="" value="">' +
                '</div>' +
                '<div class="YRR4" style="">  </div>' +
            '</div>' +
            '<div class="XRR40" style="position: absolute; width:100%; height:100%;">' +
              '<div class="" style="width:50%;"></div>' +
              '<div class="" align="center" style="width:50%;">' +
                  '<button class="btn" style="width: 60%; background-color: grey; color: white;" id="lissbtn">Search</button>' +
              '</div>' +
            '</div>'
          ));
      }else if ($('.searchbar .XRR10 option:selected').val() == "BK") {
          $("#Main .XRR2, .XRR3, .XRR5, .XRR20, .XRR40").remove();
      }else if ($('.searchbar .XRR10 option:selected').val() == "PO") {
        $(".searchbar").addClass("searchbar0");
        $(".searchbar").removeClass("searchbar1");

        $("#Main .XRR2, .XRR3, .XRR5, .XRR20, .XRR40").remove();
        $(".searchbar").append($('' +
          '<div class="XRR20" style="z-index:5; position: absolute; width:100%; height:100%;">' +
              '<div class="YRR1" align="center" style="">  </div>' +
              '<div class="YRR2" align="right" style="line-height: 30px; padding-right:10px;"> PO Number  </div>' +
              '<div class="YRR3" align="center" style="width:100%;">' +
                '<input class="" style="width: 90%; text-align:center; margin: 0 auto;" type="text" name="" value="">' +
              '</div>' +
              '<div class="YRR4" style="">  </div>' +
          '</div>' +
          '<div class="XRR40" style="position: absolute; width:100%; height:100%;">' +
            '<div class="" style="width:50%;"></div>' +
            '<div class="" align="center" style="width:50%;">' +
                '<button class="btn" style="width: 60%; background-color: grey; color: white;" id="lissbtn">Search</button>' +
            '</div>' +
          '</div>'
        ));
      }else if ($('.searchbar .XRR10 option:selected').val() == "SO") {
        $(".searchbar").addClass("searchbar0");
        $(".searchbar").removeClass("searchbar1");

        $("#Main .XRR2, .XRR3, .XRR5, .XRR20, .XRR40").remove();
        $(".searchbar").append($('' +
          '<div class="XRR20" style="z-index:5; position: absolute; width:100%; height:100%;">' +
              '<div class="YRR1" align="center" style="">  </div>' +
              '<div class="YRR2" align="right" style="line-height: 30px; padding-right:10px;"> SO Number  </div>' +
              '<div class="YRR3" align="center" style="width:100%;">' +
                '<input class="" style="width: 90%; text-align:center; margin: 0 auto;" type="text" name="" value="">' +
              '</div>' +
              '<div class="YRR4" style="">  </div>' +
          '</div>' +
          '<div class="XRR40" style="position: absolute; width:100%; height:100%;">' +
            '<div class="" style="width:50%;"></div>' +
            '<div class="" align="center" style="width:50%;">' +
                '<button class="btn" style="width: 60%; background-color: grey; color: white;" id="lissbtn">Search</button>' +
            '</div>' +
          '</div>'
        ));
      }else if ($('.searchbar .XRR10 option:selected').val() == "BR") {
        $(".searchbar").addClass("searchbar0");
        $(".searchbar").removeClass("searchbar1");

        $("#Main .XRR2, .XRR3, .XRR5, .XRR20, .XRR40").remove();
        $(".searchbar").append($('' +
          '<div class="XRR20" style="z-index:5; position: absolute; width:100%; height:100%;">' +
              '<div class="YRR1" align="center" style="">  </div>' +
              '<div class="YRR2" align="right" style="line-height: 30px; padding-right:10px;"> Brand  </div>' +
              '<div class="YRR3" align="center" style="width:100%;">' +
                '<input class="" style="width: 90%; text-align:center; margin: 0 auto;" type="text" name="" value="">' +
              '</div>' +
              '<div class="YRR4" style="">  </div>' +
          '</div>' +
          '<div class="XRR40" style="position: absolute; width:100%; height:100%;">' +
            '<div class="" style="width:50%;"></div>' +
            '<div class="" align="center" style="width:50%;">' +
                '<button class="btn" style="width: 60%; background-color: grey; color: white;" id="lissbtn">Search</button>' +
            '</div>' +
          '</div>'
        ));
      }else if ($('.searchbar .XRR10 option:selected').val() == "SKU") {
        $(".searchbar").addClass("searchbar0");
        $(".searchbar").removeClass("searchbar1");

        $("#Main .XRR2, .XRR3, .XRR5, .XRR20, .XRR40").remove();
        $(".searchbar").append($('' +
          '<div class="XRR20" style="z-index:6; position: absolute; width:100%; height:100%;">' +
              '<div class="YRR1" align="center" style="">  </div>'+
              '<div class="YRR2" align="right" style="line-height: 30px; padding-right:10px;"> SKU  </div>'+
              '<div class="YRR3" align="center" style="width:100%;">'+
                '<select class="" style="width: 100%; font-size: 14px; padding: 5px; margin: 0px 0px 0px 0px" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();">'+

                '</select>'+
              '</div>'+
              '<div class="YRR4" style="">  </div>'+
          '</div>'+
          '<div class="XRR40" style="position: absolute; width:100%; height:100%;">'+
            '<div class="" style="width:50%;"></div>'+
            '<div class="" align="center" style="width:50%;">'+
                '<button class="btn" style="width: 60%; background-color: grey; color: white;" id="lissbtn">Search</button>'+
            '</div>'+
          '</div>'
        ));

        fetSKUCAN01(subfet01);

      }else if ($('.searchbar .XRR10 option:selected').val() == "QT") {
        $(".searchbar").addClass("searchbar0");
        $(".searchbar").removeClass("searchbar1");

        $("#Main .XRR2, .XRR3, .XRR5, .XRR20, .XRR40").remove();
        $(".searchbar").append($('' +
          '<div class="XRR20" style="z-index:6; position: absolute; width:100%; height:100%;">' +
              '<div class="YRR1" align="center" style="">  </div>' +
              '<div class="YRR2" align="right" style="line-height: 30px; padding-right:10px;"> Quanity  </div>' +
              '<div class="YRR3" align="center" style="width:100%;">' +
                  '<input class="liquip1" style="width: 40%; text-align:center; margin: 0 auto;" type="text" name="" value="">' +
                  '&nbsp - &nbsp' +
                  '<input class="liquip2" style="width: 40%; text-align:center; margin: 0 auto;" type="text" name="" value="">' +
              '</div>' +
              '<div class="YRR4" style="">  </div>' +
          '</div>' +
          '<div class="XRR40" style="position: absolute; width:100%; height:100%;">' +
            '<div class="" style="width:50%;"></div>' +
            '<div class="" align="center" style="width:50%;">' +
                '<button class="btn" style="width: 60%; background-color: grey; color: white;" id="lissbtn">Search</button>' +
            '</div>' +
          '</div>'
        ));
      }else if ($('.searchbar .XRR10 option:selected').val() == "CS") {
        $(".searchbar").addClass("searchbar0");
        $(".searchbar").removeClass("searchbar1");

        $("#Main .XRR2, .XRR3, .XRR5, .XRR20, .XRR40").remove();
        $(".searchbar").append($('' +
          '<div class="XRR20" style="z-index:6; position: absolute; width:100%; height:100%;">' +
              '<div class="YRR1" align="center" style="">  </div>' +
              '<div class="YRR2" align="right" style="line-height: 30px; padding-right:10px;"> Can Size  </div>' +
              '<div class="YRR3" align="center" style="width:100%;">' +
                '<select class="" style="width: 100%; font-size: 14px; padding: 5px; margin: 0px 0px 0px 0px" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();">' +

                '</select>' +
              '</div>' +
              '<div class="YRR4" style="">  </div>' +
          '</div>' +
          '<div class="XRR40" style="position: absolute; width:100%; height:100%;">' +
            '<div class="" style="width:50%;"></div>' +
            '<div class="" align="center" style="width:50%;">' +
                '<button class="btn" style="width: 60%; background-color: grey; color: white;" id="lissbtn">Search</button>' +
            '</div>' +
          '</div>'
        ));

        fetSKUCAN02(subfet02);

      }else if ($('.searchbar .XRR10 option:selected').val() == "DV") {
        $(".searchbar").addClass("searchbar1");
        $(".searchbar").removeClass("searchbar0");

        $("#Main .XRR2, .XRR3, .XRR5, .XRR20, .XRR40").remove();
        $(".searchbar").append($('' +
          '<div class="XRR2" style="position: absolute; width:100%; height:100%;">' +
              '<div class="" style="width:5%;">  </div>' +
              '<div class="" align="center" style="width:40%;"> From </div>' +
              '<div class="" style=""> </div>' +
              '<div class="" align="center" style="width:40%;"> To </div>' +
              '<div class="" style="width:5%;">  </div>' +
          '</div>' +
          '<div class="XRR3" style="position: absolute; width:100%; height:100%;">' +
              '<div class="" style="width:5%;">  </div>' +
              '<div class="datpick1" align="center" style="height:100%; width:40%;"> <input class="dvip1" style="width: 90%; text-align:center; margin: 0 auto;" type="text" name="" value=""> </div>' +
              '<div class="" style="height:100%;"> - </div>' +
              '<div class="datpick2" align="center" style="height:100%; width:40%;"> <input class="dvip2" style="width: 90%; text-align:center; margin: 0 auto;" type="text" name="" value=""> </div>' +
              '<div class="" style="width:5%;">  </div>' +
          '</div>' +
          '<div class="XRR5" style="position: absolute; width:100%; height:100%;">' +
            '<div class="" style="width:50%;"></div>' +
            '<div class="" align="center" style="width:50%;">' +
                '<button class="btn" style="width: 60%; background-color: grey; color: white;" id="lissbtn">Search</button>' +
            '</div>' +
          '</div>'
        ));
      }
    });

    $('body').on('click', '*', function(evt) {
        if(evt.target.class == "searchbar")
            return;
        if(evt.target.id == "lissearch")
            return;
        //For descendants of menu_content being clicked, remove this check if you do not want to put constraint on descendants.
        if($(evt.target).closest('.searchbar').length)
           return;

       if(evt.target.class == "dates")
           return;
       if($(evt.target).closest('.dates').length)
          return;
        $("#Main #lissearchpad").remove();
    });

    async function fetSKUCAN01(callback) {
      resarB = "";
      await sominorload01(enjorderTabB, authori);

      try {
        var statresB = resarB['response']['status'];
        if (statresB == "200") {
          resArrB = resarB['response']['result'];

          callback();
        }else {
          alert("App got some error.")
          return;
        }
      } catch (e) {
        alert("Error, Its got some error.");
        if (resarB['error']['status'] == "301") {
          sessionStorage.clear();
          window.location.replace("login.html");
        }else {
          return;
        }
      }
    };

    async function fetSKUCAN02(callback) {
      resarC = "";
      await sominorload02(enjorderTabC, authori);

      try {
        var statresC = resarC['response']['status'];
        if (statresC == "200") {
          resArrC = resarC['response']['result'];

          callback();
        }else {
          alert("App got some error.")
          return;
        }
      } catch (e) {
        alert("Error, Its got some error.");
        if (resarC['error']['status'] == "301") {
          sessionStorage.clear();
          window.location.replace("login.html");
        }else {
          return;
        }
      }
    };

    function subfet01() {
      sop = ""; b = "";
      for(let i in resArrB){
        b = parseInt(i) + 1;
        sop = sop + '<option class="optreset" style="text-align-last:center;" value="' + b +'">' + resArrB[i].sku + '</option>';
      };
      $(".searchbar .YRR3 select").append($( sop ));
    };

    function subfet02() {
      sop = ""; b = "";
      for(let i in resArrC){
        b = parseInt(i) + 1;
        sop = sop + '<option class="optreset" style="text-align-last:center;" value="' + b +'">' + resArrC[i].cansize + '</option>';
      };
      $(".searchbar .YRR3 select").append($( sop ));
    };

    async function sominorload01(enjorderTabB, authori){

            return $.ajax({
              url:'http://192.168.1.63/APIphpjwt/',
              type:'POST',
              data: enjorderTabB,
              beforeSend: function (xhr) { xhr.setRequestHeader('Authorization', authori); },
              contentType:'application/json',
              dataType:'json',
              cache: false,
              error: function(jqXHR, exception) {
                  alert("Error, Check your network and Try it agian.");
                  return;
              }
            }).then( res => { resarB = res } );

    };

    async function sominorload02(enjorderTabC, authori){
          return $.ajax({
            url:'http://192.168.1.63/APIphpjwt/',
            type:'POST',
            data: enjorderTabC,
            beforeSend: function (xhr) { xhr.setRequestHeader('Authorization', authori); },
            contentType:'application/json',
            dataType:'json',
            cache: false,
            error: function(jqXHR, exception) {
                alert("Error, Check your network and Try it agian.");
                return;
            }
          }).then( res => { resarC = res } );
    };

    $('body').on('click', '#lissbtn', function() {

      if ($('.searchbar .XRR10 option:selected').val() == "CU") {

            var chaseinp = $('.searchbar .XRR20 .YRR3 input').val();
            $("#Main .saletabreset").remove();
            for (i = 0; i < globalsort.length; i++) {
                if ((globalsort[i].customername).indexOf(chaseinp) == -1) {
                  globalsort.splice(i, 1);
                  i = i - 1;
                }
            };
            for (var i = 0; i < globalsort.length; i++) {
                $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
                    '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].customername + '   </div>' +
                    '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].ponumber + '   </div>' +
                    '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sonumber + '   </div>' +
                    '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + globalsort[i].brand + '   </div>' +
                    '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sku_productcode + '   </div>' +
                    '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].qty + '   </div>' +
                    '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].cansize + '   </div>' +
                    '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].deliverydate + '   </div>    ' +
                  '</div>'));
            }
            $("#Main #lissearchpad").remove();

            $("#Main #lissearchfame #wbarsubCU").remove();
            $("#Main #lissearchfame .wbar b").remove();
            $("#lissearchfame .wbar").prepend($( '<b style="margin-right: 5px;"> FilterBy: </b>' ));
            $("#lissearchfame .wbar").append($( '<span class="wbarsub" id="wbarsubCU" value="' + chaseinp + '" style="line-height: 50px; position: relative; margin-right: 20px;">cust. name <span class="wbsubCUX" style="cursor: pointer; line-height: 50px;">[X]</span></span>' ));

      }else if ($('.searchbar .XRR10 option:selected').val() == "PO") {

            var ponseinp = $('.searchbar .XRR20 .YRR3 input').val();
            $("#Main .saletabreset").remove();
            for (i = 0; i < globalsort.length; i++) {
                if ((globalsort[i].ponumber).indexOf(ponseinp) == -1) {
                  globalsort.splice(i, 1);
                  i = i - 1;
                }
            };
            for (var i = 0; i < globalsort.length; i++) {
                $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
                    '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].customername + '   </div>' +
                    '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].ponumber + '   </div>' +
                    '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sonumber + '   </div>' +
                    '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + globalsort[i].brand + '   </div>' +
                    '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sku_productcode + '   </div>' +
                    '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].qty + '   </div>' +
                    '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].cansize + '   </div>' +
                    '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].deliverydate + '   </div>    ' +
                  '</div>'));
            }
            $("#Main #lissearchpad").remove();

            $("#Main #lissearchfame #wbarsubPO").remove();
            $("#Main #lissearchfame .wbar b").remove();
            $("#lissearchfame .wbar").prepend($( '<b style="margin-right: 5px;"> FilterBy: </b>' ));
            $("#lissearchfame .wbar").append($( '<span class="wbarsub" id="wbarsubPO" value="' + ponseinp + '" style="line-height: 50px; position: relative; margin-right: 20px;">PO. number <span class="wbsubPOX" style="cursor: pointer; line-height: 50px;">[X]</span></span>' ));

      }else if ($('.searchbar .XRR10 option:selected').val() == "SO") {

            var sonseinp = $('.searchbar .XRR20 .YRR3 input').val();
            $("#Main .saletabreset").remove();
            for (i = 0; i < globalsort.length; i++) {
                if ((globalsort[i].sonumber).indexOf(sonseinp) == -1) {
                    globalsort.splice(i, 1);
                    i = i - 1;
                }
            };
            for (var i = 0; i < globalsort.length; i++) {
                $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
                    '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].customername + '   </div>' +
                    '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].ponumber + '   </div>' +
                    '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sonumber + '   </div>' +
                    '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + globalsort[i].brand + '   </div>' +
                    '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sku_productcode + '   </div>' +
                    '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].qty + '   </div>' +
                    '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].cansize + '   </div>' +
                    '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].deliverydate + '   </div>    ' +
                  '</div>'));
            }
            $("#Main #lissearchpad").remove();

            $("#Main #lissearchfame #wbarsubSO").remove();
            $("#Main #lissearchfame .wbar b").remove();
            $("#lissearchfame .wbar").prepend($( '<b style="margin-right: 5px;"> FilterBy: </b>' ));
            $("#lissearchfame .wbar").append($( '<span class="wbarsub" id="wbarsubSO" value="' + sonseinp + '" style="line-height: 50px; position: relative; margin-right: 20px;">SO. number <span class="wbsubSOX" style="cursor: pointer; line-height: 50px;">[X]</span></span>' ));

      }else if ($('.searchbar .XRR10 option:selected').val() == "BR") {

            var braseinp = $('.searchbar .XRR20 .YRR3 input').val();
            $("#Main .saletabreset").remove();
            for (i = 0; i < globalsort.length; i++) {
                if ((globalsort[i].brand).indexOf(braseinp) == -1) {
                    globalsort.splice(i, 1);
                    i = i - 1;
                }
            };
            for (var i = 0; i < globalsort.length; i++) {
                $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
                    '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].customername + '   </div>' +
                    '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].ponumber + '   </div>' +
                    '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sonumber + '   </div>' +
                    '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + globalsort[i].brand + '   </div>' +
                    '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sku_productcode + '   </div>' +
                    '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].qty + '   </div>' +
                    '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].cansize + '   </div>' +
                    '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].deliverydate + '   </div>    ' +
                  '</div>'));
            }
            $("#Main #lissearchpad").remove();

            $("#Main #lissearchfame #wbarsubBR").remove();
            $("#Main #lissearchfame .wbar b").remove();
            $("#lissearchfame .wbar").prepend($( '<b style="margin-right: 5px;"> FilterBy: </b>' ));
            $("#lissearchfame .wbar").append($( '<span class="wbarsub" id="wbarsubBR" value="' + braseinp + '" style="line-height: 50px; position: relative; margin-right: 20px;">brand <span class="wbsubBRX" style="cursor: pointer; line-height: 50px;">[X]</span></span>' ));

      }else if ($('.searchbar .XRR10 option:selected').val() == "SKU") {

            var skuseinp = $('.searchbar .XRR20 option:selected').text();
            $("#Main .saletabreset").remove();
            for (i = 0; i < globalsort.length; i++) {
                if ((globalsort[i].sku_productcode).indexOf(skuseinp) == -1) {
                    globalsort.splice(i, 1);
                    i = i - 1;
                }
            };
            for (var i = 0; i < globalsort.length; i++) {
                $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
                    '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].customername + '   </div>' +
                    '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].ponumber + '   </div>' +
                    '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sonumber + '   </div>' +
                    '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + globalsort[i].brand + '   </div>' +
                    '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sku_productcode + '   </div>' +
                    '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].qty + '   </div>' +
                    '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].cansize + '   </div>' +
                    '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].deliverydate + '   </div>    ' +
                  '</div>'));
            }
            $("#Main #lissearchpad").remove();

            $("#Main #lissearchfame #wbarsubSKU").remove();
            $("#Main #lissearchfame .wbar b").remove();
            $("#lissearchfame .wbar").prepend($( '<b style="margin-right: 5px;"> FilterBy: </b>' ));
            $("#lissearchfame .wbar").append($( '<span class="wbarsub" id="wbarsubSKU" value="' + skuseinp + '" style="line-height: 50px; position: relative; margin-right: 20px;">SKU <span class="wbsubSKUX" style="cursor: pointer; line-height: 50px;">[X]</span></span>' ));

      }else if ($('.searchbar .XRR10 option:selected').val() == "QT") {

            var qutseinp1 = $('.searchbar .XRR20 .YRR3 .liquip1').val();
            var qutseinp2 = $('.searchbar .XRR20 .YRR3 .liquip2').val();
            $("#Main .saletabreset").remove();
            for (i = 0; i < globalsort.length; i++) {
                setqty =  parseInt(globalsort[i].qty);
                if (qutseinp1 > setqty || setqty > qutseinp2) {
                    globalsort.splice(i, 1);
                    i = i - 1;
                }
            };
            for (var i = 0; i < globalsort.length; i++) {
                $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
                    '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].customername + '   </div>' +
                    '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].ponumber + '   </div>' +
                    '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sonumber + '   </div>' +
                    '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + globalsort[i].brand + '   </div>' +
                    '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sku_productcode + '   </div>' +
                    '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].qty + '   </div>' +
                    '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].cansize + '   </div>' +
                    '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].deliverydate + '   </div>    ' +
                  '</div>'));
            }
            $("#Main #lissearchpad").remove();

            $("#Main #lissearchfame #wbarsubQT").remove();
            $("#Main #lissearchfame .wbar b").remove();
            $("#lissearchfame .wbar").prepend($( '<b style="margin-right: 5px;"> FilterBy: </b>' ));
            $("#lissearchfame .wbar").append($( '<span class="wbarsub" id="wbarsubQT" value1="' + qutseinp1 + '" value2="' + qutseinp2 + '" style="line-height: 50px; position: relative; margin-right: 20px;">quantity <span class="wbsubQTX" style="cursor: pointer; line-height: 50px;">[X]</span></span>' ));

      }else if ($('.searchbar .XRR10 option:selected').val() == "CS") {

            var casseinp = $('.searchbar .XRR20 option:selected').text();
            $("#Main .saletabreset").remove();
            for (i = 0; i < globalsort.length; i++) {
                if ((globalsort[i].cansize).indexOf(casseinp) == -1) {
                    globalsort.splice(i, 1);
                    i = i - 1;
                }
            };
            for (var i = 0; i < globalsort.length; i++) {
                $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
                    '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].customername + '   </div>' +
                    '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].ponumber + '   </div>' +
                    '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sonumber + '   </div>' +
                    '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + globalsort[i].brand + '   </div>' +
                    '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sku_productcode + '   </div>' +
                    '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].qty + '   </div>' +
                    '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].cansize + '   </div>' +
                    '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].deliverydate + '   </div>    ' +
                  '</div>'));
            }
            $("#Main #lissearchpad").remove();

            $("#Main #lissearchfame #wbarsubCS").remove();
            $("#Main #lissearchfame .wbar b").remove();
            $("#lissearchfame .wbar").prepend($( '<b style="margin-right: 5px;"> FilterBy: </b>' ));
            $("#lissearchfame .wbar").append($( '<span class="wbarsub" id="wbarsubCS" value="' + casseinp + '" style="line-height: 50px; position: relative; margin-right: 20px;">can size <span class="wbsubCSX" style="cursor: pointer; line-height: 50px;">[X]</span></span>' ));

      }else if ($('.searchbar .XRR10 option:selected').val() == "DV") {
            var dv1seinp = $('.searchbar .XRR3 .dvip1').val();
            var dv2seinp = $('.searchbar .XRR3 .dvip2').val();
            [dayA0, monthA0, yearA0] = dv1seinp.split("/");
            [dayB0, monthB0, yearB0] = dv2seinp.split("/");
            $("#Main .saletabreset").remove();
            for (i = 0; i < globalsort.length; i++) {
                [dayC0, monthC0, yearC0] = globalsort[i].deliverydate.split("/");
                if ((new Date(yearC0, monthC0 - 1, dayC0) - new Date(yearA0, monthA0 - 1, dayA0)) < 0 || (new Date(yearC0, monthC0 - 1, dayC0) - new Date(yearB0, monthB0 - 1, dayB0)) > 0) {
                    globalsort.splice(i, 1);
                    i = i - 1;
                }
            };
            for (var i = 0; i < globalsort.length; i++) {
                $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
                    '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].customername + '   </div>' +
                    '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].ponumber + '   </div>' +
                    '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sonumber + '   </div>' +
                    '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + globalsort[i].brand + '   </div>' +
                    '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].sku_productcode + '   </div>' +
                    '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].qty + '   </div>' +
                    '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].cansize + '   </div>' +
                    '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[i].deliverydate + '   </div>    ' +
                  '</div>'));
            }
            $("#Main #lissearchpad").remove();

            $("#Main #lissearchfame #wbarsubDV").remove();
            $("#Main #lissearchfame .wbar b").remove();
            $("#lissearchfame .wbar").prepend($( '<b style="margin-right: 5px;"> FilterBy: </b>' ));
            $("#lissearchfame .wbar").append($( '<span class="wbarsub" id="wbarsubDV" value1="' + dv1seinp + '" value2="' + dv2seinp + '" style="line-height: 50px; position: relative; margin-right: 20px;">delivery date <span class="wbsubDVX" style="cursor: pointer; line-height: 50px;">[X]</span></span>' ));

      }

    });

    $('body').on('click', '#lissearchfame .wbar .wbarsub span', function() {
        globalsort = JSON.parse(sessionStorage.getItem("databG"));

        $(this).parent().remove();
        $("#Main .saletabreset").remove();
        for (var i = 0; i < $(".wbar .wbarsub").length; i++) {

            if ( $(".wbar .wbarsub")[i].id == "wbarsubCU" ) {

                  for (ix = 0; ix < globalsort.length; ix++) {
                      if ((globalsort[ix].customername).indexOf( $(".wbar .wbarsub")[i].getAttribute("value") ) == -1) {
                          globalsort.splice(ix, 1);
                          ix = ix - 1;
                      }
                  };

            }else if ( $(".wbar .wbarsub")[i].id == "wbarsubPO" ) {

                  for (ix = 0; ix < globalsort.length; ix++) {
                      if ((globalsort[ix].ponumber).indexOf( $(".wbar .wbarsub")[i].getAttribute("value") ) == -1) {
                          globalsort.splice(ix, 1);
                          ix = ix - 1;
                      }
                  };

            }else if ( $(".wbar .wbarsub")[i].id == "wbarsubSO" ) {

                  for (ix = 0; ix < globalsort.length; ix++) {
                      if ((globalsort[ix].sonumber).indexOf( $(".wbar .wbarsub")[i].getAttribute("value") ) == -1) {
                          globalsort.splice(ix, 1);
                          ix = ix - 1;
                      }
                  };

            }else if ( $(".wbar .wbarsub")[i].id == "wbarsubBR" ) {
                  for (ix = 0; ix < globalsort.length; ix++) {
                      if ((globalsort[ix].brand).indexOf( $(".wbar .wbarsub")[i].getAttribute("value") ) == -1) {
                          globalsort.splice(ix, 1);
                          ix = ix - 1;
                      }
                  };
            }else if ( $(".wbar .wbarsub")[i].id == "wbarsubSKU" ) {
                  for (ix = 0; ix < globalsort.length; ix++) {
                      if ((globalsort[ix].sku_productcode).indexOf( $(".wbar .wbarsub")[i].getAttribute("value") ) == -1) {
                          globalsort.splice(ix, 1);
                          ix = ix - 1;
                      }
                  };
            }else if ( $(".wbar .wbarsub")[i].id == "wbarsubQT" ) {

                  for (ix = 0; ix < globalsort.length; ix++) {
                      setqty =  parseInt(globalsort[ix].qty);
                      qutseinp1 = parseInt( $(".wbar .wbarsub")[i].getAttribute("value1") );
                      qutseinp2 = parseInt( $(".wbar .wbarsub")[i].getAttribute("value2") );
                      if (qutseinp1 > setqty || setqty > qutseinp2) {
                          globalsort.splice(ix, 1);
                          ix = ix - 1;
                      }
                  };

            }else if ( $(".wbar .wbarsub")[i].id == "wbarsubCS" ) {

                  for (ix = 0; ix < globalsort.length; ix++) {
                      if ((globalsort[ix].cansize).indexOf( $(".wbar .wbarsub")[i].getAttribute("value") ) == -1) {
                          globalsort.splice(ix, 1);
                          ix = ix - 1;
                      }
                  };

            }else if ( $(".wbar .wbarsub")[i].id == "wbarsubDV" ) {

                  for (ix = 0; ix < globalsort.length; ix++) {
                    [dayA0, monthA0, yearA0] = $(".wbar .wbarsub")[i].getAttribute("value1").split("/");
                    [dayB0, monthB0, yearB0] = $(".wbar .wbarsub")[i].getAttribute("value2").split("/");
                    [dayC0, monthC0, yearC0] = globalsort[ix].deliverydate.split("/");
                    if ((new Date(yearC0, monthC0 - 1, dayC0) - new Date(yearA0, monthA0 - 1, dayA0)) < 0 || (new Date(yearC0, monthC0 - 1, dayC0) - new Date(yearB0, monthB0 - 1, dayB0)) > 0) {
                          globalsort.splice(ix, 1);
                          ix = ix - 1;
                    };
                  }

            }
        }

        if ($(".wbar .wbarsub").length == 0) {
          $("#Main #lissearchfame .wbar b").remove();
        }

        for (var iy = 0; iy < globalsort.length; iy++) {
          $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
              '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[iy].customername + '   </div>' +
              '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[iy].ponumber + '   </div>' +
              '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[iy].sonumber + '   </div>' +
              '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + globalsort[iy].brand + '   </div>' +
              '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[iy].sku_productcode + '   </div>' +
              '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[iy].qty + '   </div>' +
              '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[iy].cansize + '   </div>' +
              '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + globalsort[iy].deliverydate + '   </div>    ' +
            '</div>'));
        }

    });



});
