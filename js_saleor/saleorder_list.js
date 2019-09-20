$(document).ready(function() {

    var magnifypic = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFHGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS42LWMxNDUgNzkuMTYzNDk5LCAyMDE4LzA4LzEzLTE2OjQwOjIyICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgeG1sbnM6cGhvdG9zaG9wPSJodHRwOi8vbnMuYWRvYmUuY29tL3Bob3Rvc2hvcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgQ0MgMjAxOSAoV2luZG93cykiIHhtcDpDcmVhdGVEYXRlPSIyMDE5LTA5LTAzVDAzOjQ4OjI5KzA3OjAwIiB4bXA6TW9kaWZ5RGF0ZT0iMjAxOS0wOS0wM1QwNDowNzozOSswNzowMCIgeG1wOk1ldGFkYXRhRGF0ZT0iMjAxOS0wOS0wM1QwNDowNzozOSswNzowMCIgZGM6Zm9ybWF0PSJpbWFnZS9wbmciIHBob3Rvc2hvcDpDb2xvck1vZGU9IjMiIHBob3Rvc2hvcDpJQ0NQcm9maWxlPSJzUkdCIElFQzYxOTY2LTIuMSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDoyODhhMDZkOS1lNzI3LTNjNDAtYTA0Ni0yYmZiMmVkNjI3ZDUiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6Mjg4YTA2ZDktZTcyNy0zYzQwLWEwNDYtMmJmYjJlZDYyN2Q1IiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6Mjg4YTA2ZDktZTcyNy0zYzQwLWEwNDYtMmJmYjJlZDYyN2Q1Ij4gPHhtcE1NOkhpc3Rvcnk+IDxyZGY6U2VxPiA8cmRmOmxpIHN0RXZ0OmFjdGlvbj0iY3JlYXRlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDoyODhhMDZkOS1lNzI3LTNjNDAtYTA0Ni0yYmZiMmVkNjI3ZDUiIHN0RXZ0OndoZW49IjIwMTktMDktMDNUMDM6NDg6MjkrMDc6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCBDQyAyMDE5IChXaW5kb3dzKSIvPiA8L3JkZjpTZXE+IDwveG1wTU06SGlzdG9yeT4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz58hdBNAAACn0lEQVRYhe2YPWgUQRiGn/MsjJUQRAOCP5dol04QEUxQG4uAioKioEFBVCL+gaS0CUGwsrIIAQUFxR9QVDCawtIfMCFBAhaKipwgaqHoxbWYiX47N7M7s7voFnlhmLlh5p1nZ26/+e4qURRRZs353wBpmgXMq9IDzrV1ViqVtHmLgR5gNVADqsBr4BlwH5jIAmN9YaMoaioJ2gjcAr4DUUIZBfZlAWxiCQAcSoGylRFgeR7Aig3IOOJW4CHQaQyrA/eAceAHsArYAHQY477o/ic+gF7UQlVgkviuvAB6cXx/ga3AXWPOV2CRD2DoEV82FhpOW0TotOXBCgVcbyxwUXhdBW56QPYZHgeKBHwsjF8Kn9u6r9cDEOCG8PkEzC8CsBVoCOMd2uOo/rzWEw6gjXhY2lsE4GFhWJcewLkAuBndEX7nQwBdV9060b6u6/26PpUB8Klot4dMdAEuEe1xXW8CXgHTIQtoTYr20pCJLsCqaDfE2BUh5kI/Hd6pcgXbD6Jd0/Ul1I2RRTXRfhc00/GS9PP3Sz2VEUrqivC7EMTiAOwgHmC7cgJ+FF4niwAEGBOmozngBok/bFtRgLsM4xMZ4LoMj4GkwVmShefGAocC4LqNud9I+YmRBXAZKkTIhYZIjmUtNB9rRDz4ewP6JKxrgEfAPNE3jbq+xnT5BaxEJbXdwELDchvqRnqAClfDLkAvaovaUddVaMpfBzZrD5nV9LgAQ4/YVB/w3gOsAZwBFuh5E5YxW3wAfY7YVAvqDe9EHevMLfEWdedOAdeAN7q/CpwFjlm8tuuxfwCbFLiDeXQE+27vTGT5h4AABx2Qe8oCCCqvtO5kWQBBpf0m4OcyAQLsNgCPlw0QVDwcQWc43mGmTCr9/4OzgHlVesDfhL6MXtt13MUAAAAASUVORK5CYII='

    async function solistload(enjorderTabG, authori){
            return $.ajax({
              url:'http://192.168.1.63/APIphpjwt/',
              type:'POST',
              data: enjorderTabG,
              beforeSend: function (xhr) { xhr.setRequestHeader('Authorization', authori); },
              contentType:'application/json',
              dataType:'json',
              cache: false,
              error: function(jqXHR, exception) {
                subfetsolist1();
                alert("Error, Check your network and Try it agian.");
                return;
              }
            }).then( res => { resarG = res } );
    };

    async function fetsolist(callback0, callback1) {
      resarG = "";
      await solistload(enjorderTabG, authori);
      try {
        var statresG = resarG['response']['status'];
        if (statresG == "200") {
          resArrG = resarG['response']['result'];
          callback0();
          sessionStorage.setItem("databG", JSON.stringify(resArrG));
          window['globalsort'] = resArrG;
        }else {
          alert("App got some error.")
          return;
        }
      } catch (e) {
        alert("Error, Its got some error.");
        if (resarG['error']['status'] == "301") {
          sessionStorage.clear();
          window.location.replace("login.html");
        }else {
          callback1();
          alert("Error, Its got some error.");
          return;
        }
      }
    };

    function subfetsolist0() {
      rowSOlist = resArrG.length;
      $("#Main").html("");
      $("#Main").html('<div id="lissearchfame" style="display:grid;"><span class="wbar" style="line-height: 50px; position: absolute;">  </span><div id="lissearch" style="cursor: pointer; margin-left: 920px; margin-bottom: 10px; position: relative; background-image: url(' + magnifypic + '); width:40px; height:40px;"></div></div>' +
      '<div class="table-responsive" style="width: 1000px; height:500px">' +
        '<div class="row saletab" style="width: 100%; padding: 0px; margin-left: 0px;">' +
          '<div class="col-xs-2 boxy roxy" align="center" id="liscust"  style="cursor: pointer; font-size: 12px; line-height: 20px; height: 20px;">  CUSTOMER NAME   <span class="caret"></div>' +
          '<div class="col-xs-1 boxy roxy" align="center" id="lispo" style="cursor: pointer; font-size: 12px; line-height: 20px; height: 20px;">  PO   <span class="caret"></div>' +
          '<div class="col-xs-1 boxy roxy" align="center" id="lisso" style="cursor: pointer; font-size: 12px; line-height: 20px; height: 20px;">  SO   <span class="caret"></div>' +
          '<div class="col-xs-2 boxy roxy" align="center" id="lisbrn" style="cursor: pointer; font-size: 12px; line-height: 20px; height: 20px;">  BRAND   <span class="caret"></div>' +
          '<div class="col-xs-1 boxy roxy" align="center" id="lispro" style="cursor: pointer; font-size: 12px; line-height: 20px; height: 20px;">  SKU  <span class="caret"></div>' +
          '<div class="col-xs-2 boxy roxy" align="center" id="lisqty" style="cursor: pointer; font-size: 12px; line-height: 20px; height: 20px;">  QTY   <span class="caret"></div>' +
          '<div class="col-xs-1 boxy roxy" align="center" id="liscan" style="cursor: pointer; font-size: 12px; line-height: 20px; height: 20px;">  CAN    <span class="caret"></div>' +
          '<div class="col-xs-2 boxy roxy" align="center" id="lisdlv" style="cursor: pointer; font-size: 12px; line-height: 20px; height: 20px;">  DELIVERY DATE   <span class="caret"></div>' +
        '</div>' +
        '</div>'
      );
      for (i = 0; i < rowSOlist; i++) {
        $("#Main .saletab").append($('<div class="saletabrow' + i + ' saletabreset">' +
            '<div class="col-xs-2 boxy roxy custname" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + resArrG[i].customername + '   </div>' +
            '<div class="col-xs-1 boxy roxy ponum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + resArrG[i].ponumber + '   </div>' +
            '<div class="col-xs-1 boxy roxy sonum" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + resArrG[i].sonumber + '   </div>' +
            '<div class="col-xs-2 boxy roxy brand" align="left"  style="font-size: 12px; line-height: 20px; height: 20px;">   ' + resArrG[i].brand + '   </div>' +
            '<div class="col-xs-1 boxy roxy prodcode" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + resArrG[i].sku_productcode + '   </div>' +
            '<div class="col-xs-2 boxy roxy qty" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + resArrG[i].qty + '   </div>' +
            '<div class="col-xs-1 boxy roxy cansize" align="center"  style="padding-left: 0px; padding-right: 0px; font-size: 12px; line-height: 20px; height: 20px;">  ' + resArrG[i].cansize + '   </div>' +
            '<div class="col-xs-2 boxy roxy deldate" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  ' + resArrG[i].deliverydate + '   </div>    ' +
          '</div>'));
      };
    };

    function subfetsolist1() {
      $("#Main").html("");
      $("#Main").html('<div class="table-responsive">' +
        '<div class="row saletab" style="width: 100%; padding: 0px; margin-left: 0px;">' +
          '<div class="col-xs-2 boxy roxy" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  CUSTOMER NAME   </div>' +
          '<div class="col-xs-1 boxy roxy" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  PO    </div>' +
          '<div class="col-xs-1 boxy roxy" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  SO    </div>' +
          '<div class="col-xs-2 boxy roxy" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  BRAND   </div>' +
          '<div class="col-xs-1 boxy roxy" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  SKU   </div>' +
          '<div class="col-xs-2 boxy roxy" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  QTY   </div>' +
          '<div class="col-xs-1 boxy roxy" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  CAN   </div>' +
          '<div class="col-xs-2 boxy roxy" align="center"  style="font-size: 12px; line-height: 20px; height: 20px;">  DELIVERY DATE   </div>' +
        '</div>' +
        '</div>'
      );

    };

    $("#saleorderlist").click(function() {

      fetsolist(subfetsolist0, subfetsolist1);   //****
    });

});
