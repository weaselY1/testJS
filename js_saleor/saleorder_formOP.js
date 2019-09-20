$(document).ready(function() {

    var mdetnumber = 0;
    function pad (str, max) {
        str = str.toString();
        return str.length < max ? pad("0" + str, max) : str;
    };

    $('body').on('click', '#adddlist', function() {
        mdetnumber = mdetnumber + 1;

        var datab0 = globalSKU;
        var datab1 = globalCS;
        var datab2 = globallid;
        var datab3 = globalnwdw;
        var datab4 = globalother;

        sop0 = "";
        for(let i in datab0){
          b = parseInt(i) + 1;
          sop0 = sop0 + '<option class="optreset" style="text-align-last:center;" value="' + b +'">' + datab0[i].sku + '</option>';
        };
        sop1 = "";
        for(let i in datab1){
          sop1 = sop1 + '<option class="optreset" style="text-align-last:center;" value="' + i +'">' + datab1[i].cansize + '</option>';
        };
        sop2 = "";
        for(let i in datab2){
          sop2 = sop2 + '<option class="optreset" style="text-align-last:center;" value="' + i +'">' + datab2[i].lids + '</option>';
        };
        sop3 = "";
        for(let i in datab3){
          sop3 = sop3 + '<option class="optreset" style="text-align-last:center;" value="' + i +'">' + datab3[i].NWDW + '</option>';
        };
        sop4 = "";
        for(let i in datab4){
          sop4 = sop4 + '<option class="optreset" style="text-align-last:center;" value="' + i +'">' + datab4[i].other + '</option>';
        };

        $("#mdetail").append($('<div class="mdet01 mdetail' + mdetnumber + '">    <div id="cust" class="col-xs-1 boxy SO117" align="center" style="height: 110px; padding: 0px;">   <input class="SO017" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">  <span class="SO217 printspan" style="line-height: 110px; display:none;"></span>   </div>    <div class="col-xs-1 boxy SO118" align="center" style="height: 110px; padding: 0px;" id="">   <select class="SO018" id="" style="width: 100%; height: 110px;" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option style="height: 20px;" value="0"></option>' + sop0 + '</select>   <span class="SO218 printspan" style="line-height: 110px; display:none;"></span>   </div>    <div class="col-xs-5 boxy" align="center" style="height: 110px; padding: 0px;">      <div class="col-xs-12 SO119" align="center" style="text-align:left; height: 20px; padding-left: 10px;" id="">   </div>   <div id="" class="col-xs-12" align="center" style="height: 2px;">       </div>   <div class="col-xs-12 SO120" align="center" style="text-align:left; height: 20px; padding-left: 10px;" id="">   </div>   <div id="" class="col-xs-12" align="center" style="height: 2px;">       </div>   <div class="col-xs-2" align="left" style="height: 20px; padding-left: 10px; padding-right: 0px;">   Other:   </div>      <div class="col-xs-10 SO121" align="center" style="height: 20px; padding: 0px; z-index: 3;" id="">   <select class="SO021" style="width: 100%;" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option value=""></option>' + sop4 + '</select>   <span class="SO221 printspan" style="text-align:left; display:none;"></span>   </div>   <div id="" class="col-xs-12" align="center" style="height: 2px;">       </div>   <div class="col-xs-2" align="left" style="height: 20px; padding-left: 10px; padding-right: 0px;">   Brand:   </div>      <div class="col-xs-4 SO122" align="center" style="height: 20px; padding: 0px;">   <input class="SO022" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">   <span class="SO222 printspan" style="text-align:left; display:none;"></span>   </div>      <div class="col-xs-2" align="left" style="height: 20px; padding-left: 10px; padding-right: 0px;">   CanSize:   </div>      <div class="col-xs-4 SO123" align="center" style="height: 20px; padding: 0px; z-index: 2;" id="">   <select class="SO023" style="width: 100%;" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option value=""></option>' + sop1 + '</select>   <span class="SO223 printspan" style="text-align:left; display:none;"></span>   </div>   <div id="" class="col-xs-12" align="center" style="height: 2px;">       </div>   <div class="col-xs-2" align="left" style="height: 20px; padding-left: 10px; padding-right: 0px;">   Lids:   </div>      <div class="col-xs-4 SO124" align="center" style="height: 20px; padding: 0px; z-index: 1;" id="">   <select class="SO024" style="width: 100%;" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option value=""></option>' + sop2 + '</select>   <span class="SO224 printspan" style="text-align:left; display:none;"></span>   </div>      <div class="col-xs-2" align="left" style="height: 20px; padding-left: 10px; padding-right: 0px;">   Nw/Dw:   </div>      <div class="col-xs-4 SO125" align="center" style="height: 20px; padding: 0px; z-index: 1;" id="">   <select class="SO025" style="width: 100%;" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option value=""></option>' + sop3 + '</select>   <span class="SO225 printspan" style="text-align:left; display:none;"></span>   </div></div>    <div class="col-xs-1 boxy SO126" align="center" style="height: 110px; padding: 0px;">   <input class="SO026" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">    <span class="SO226 printspan" style="line-height: 110px; display:none;"></span>    </div>    <div class="col-xs-1 boxy SO127" align="center" style="height: 110px; padding: 0px;">   <input class="SO027" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">   <span class="SO227 printspan" style="line-height: 110px; display:none;"></span>    </div><div class="col-xs-2 boxy roxy" align="center" style="line-height: 110px; height: 110px;">   <div class="SO128" style="text-align: center;"></div>  <span class="xsector" value="' + mdetnumber + '" style="cursor: pointer; position: absolute; left: 100%; top: 0%; width: 20px; height: 20px; background-image: url(' + delepic + '); transform: translate(-20px,0px);"></span>  </div><div class="col-xs-1" align="center" style="height: 110px;">     </div></div>'));

        zappli = parseInt(mdetnumber);
        for (i = 0; i <= mdetnumber; i++) {
          $('.mdetail' + i + ' .SO121').css("z-index", (3 + (zappli * 3)).toString());
          $('.mdetail' + i + ' .SO123').css("z-index", (2 + (zappli * 3)).toString());
          $('.mdetail' + i + ' .SO124').css("z-index", (1 + (zappli * 3)).toString());
          $('.mdetail' + i + ' .SO125').css("z-index", (1 + (zappli * 3)).toString());

          zappli = zappli - 1;
        }
    });

    $('body').on('click', '.xsector', function() {
        var myval = $(this).attr("value");
        $('.mdetail' + myval + '').remove();
        mdetnumber = mdetnumber - 1;

        sumso = 0;
        for (i = 0; i <= mdetnumber; i++) {
            sumso = sumso + parseFloat($('.mdetail' + i + ' .SO128').text());
        }
        $('.SO129').html(sumso);
    });

    $('body').on('click', '.SO018 Option', function() {
      var datab0 = JSON.parse(sessionStorage.getItem("databB"));
      datab0.unshift({'sku': '', 'des1': '', 'des2': ''});

      for (i = 0; i <= mdetnumber; i++) {
          $('.mdetail' + i + ' .SO119').html(datab0[$('.mdetail' + i + ' .SO018').val()].des1);
          $('.mdetail' + i + ' .SO120').html(datab0[$('.mdetail' + i + ' .SO018').val()].des2);
      }
    });

    $('body').on('change paste keyup', '.SO017, .SO026, .SO027', function() {
      sumso = 0;
      for (i = 0; i <= mdetnumber; i++) {
          floatsum = (parseFloat($('.mdetail' + i + ' .SO026').val()) * parseInt($('.mdetail' + i + ' .SO017').val())) * (1 - parseFloat($('.mdetail' + i + ' .SO027').val()));
          if ( isNaN(floatsum.toFixed(2)) ){
            $('.mdetail' + i + ' .SO128').html( "" );
          }else {
            $('.mdetail' + i + ' .SO128').html( floatsum.toFixed(2) );
          }
          sumso = sumso + parseFloat($('.mdetail' + i + ' .SO128').text());
      }
      $('.SO129').html(sumso);
    });

    $('body').on('click', '.SO04 Option', function() {
      var datab = JSON.parse(sessionStorage.getItem("datab"));
      datab.unshift({'name': '', 'addr': '', 'addr2': '', 'addr3': '', 'telp': '', 'fax': '', 'email': '', 'custid': ''});

      $('body .SO16').html(datab[$(".SO04 option:selected").val()].addr);
      $('body .SO17').html(datab[$(".SO04 option:selected").val()].addr2);
      $('body .SO18').html(datab[$(".SO04 option:selected").val()].addr3);
      $('body .SO19').html(datab[$(".SO04 option:selected").val()].telp);
      $('body .SO110').html(datab[$(".SO04 option:selected").val()].fax);
      $('body .SO111').html(datab[$(".SO04 option:selected").val()].email);
      $('body .SO15').html(datab[$(".SO04 option:selected").val()].custid);
    });

    $('body').on('click', '#saveSO', function() {

          var prom0 =  new Promise(function(resolve) {
            customername = $(".SO04 option:selected").text();
            ponumber = $(".SO03 option:selected").text();
            sonumber = $(".SO02").val();
            deliverydate = $(".SO014").val();

            var order = {
              name: "addtabAdupli",
              param: {  cusname: customername,
                        ponumb: ponumber,
                        sonumb: sonumber,
                        delivdate: deliverydate,
                        mdet: {}
                    }
            }

          for (i = 0; i <= mdetnumber; i++) {
              brand = $('.mdetail' + i + ' .SO022').val();
              sku_productcode =  $('.mdetail' + i + ' .SO018 option:selected').text();
              qty = $('.mdetail' + i + ' .SO017').val();
              cansize = $('.mdetail' + i + ' .SO023 option:selected').text();

              order['param']['mdet'][i] = { band: brand, sku: sku_productcode, qty: qty, cansize: cansize }
          }

            var enjorder = JSON.stringify(order);
            resolve(enjorder);
          });

          prom0.then(val => {
              keytex = sessionStorage.getItem("jwtk");
              var authori = 'Bearer ' + keytex;
              $.ajax({
                url:'http://192.168.1.63/APIphpjwt/',
                type:'POST',
                data: val,
                beforeSend: function (xhr) {
                    xhr.setRequestHeader('Authorization', authori);
                },
                contentType:'application/json',
                dataType:'json',
                success: function(resItemTab){
                  alert(resItemTab['response']['result']);
                },
                error: function(jqXHR, exception) {
                  alert("Error, Check your network and Try it agian.");
                }
              })
          });

    });

    $('body').on('click', '#cancelSO', function() {

      $("#saleorderform").trigger('click');

    });

    $(".SO13").click(function() {
      $(".SO13").css("z-index", "2");
      $(".SO14").css("z-index", "1");
    });

    $(".SO14").click(function() {
      $(".SO13").css("z-index", "3");
      $(".SO14").css("z-index", "2");
    });

    $('body').on('click', '#printSO', function() {

      $(".SO21").text($(".SO01").val());
      $(".SO22").text($(".SO02").val());
      $(".SO23").text($(".SO03 option:selected").text());
      $(".SO24").text($(".SO04 option:selected").text());
      $(".SO212").text($(".SO012").val());
      $(".SO213").text($(".SO013").val());
      $(".SO214").text($(".SO014").val());
      $(".SO215").text($(".SO015").val());
      $(".SO216").text($(".SO016").val());

      for (i = 0; i <= mdetnumber; i++) {
        $('.mdetail' + i + ' .SO217').text($('.mdetail' + i + ' .SO017').val());
        $('.mdetail' + i + ' .SO218').text($('.mdetail' + i + ' .SO018 option:selected').text());
        $('.mdetail' + i + ' .SO221').text($('.mdetail' + i + ' .SO021 option:selected').text());
        $('.mdetail' + i + ' .SO222').text($('.mdetail' + i + ' .SO022').val());
        $('.mdetail' + i + ' .SO223').text($('.mdetail' + i + ' .SO023 option:selected').val());
        $('.mdetail' + i + ' .SO224').text($('.mdetail' + i + ' .SO024 option:selected').val());
        $('.mdetail' + i + ' .SO225').text($('.mdetail' + i + ' .SO025 option:selected').val());
        $('.mdetail' + i + ' .SO226').text($('.mdetail' + i + ' .SO026').val());
        $('.mdetail' + i + ' .SO227').text($('.mdetail' + i + ' .SO027').val());
      }

      $(".SO230").text($(".SO030").val());

      var win = window.open('','','width=1200,height=900');
      var is_chrome = Boolean(win.chrome);

      win.document.write('<html><head><title> </title><link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" integrity="sha384-BVYiiSIFeK1dGmJRAkycuHAHRg32OmUcww7on3RYdg4Va+PmSTsz/K68vbdEjh4u" crossorigin="anonymous"></head><body>');
      win.document.write('<style>.boxy{background: #b3ddff; border-top: 1px solid black; border-left: 1px solid black; color: black; }</style>');
      win.document.write('<style>.toxy{border-top: 1px solid black; color: black; }</style>');
      win.document.write('<style>.loxy{background: #b3ddff; border-left: 1px solid black; color: black; }</style>');
      win.document.write('<style>.roxy{background: #b3ddff; border-right: 1px solid black; color: black; }</style>');
      win.document.write('<style>.btn, .dates, .dates0 { display:none !important; }</style>');
      win.document.write('<style>@media print { @page { margin-bottom: 30px; margin-top: 20px; margin-left: 30px; margin-right: -30px; } div, span {font-size: 11px;} .btn,input,select,textarea { display:none !important; } .printspan { display:block !important; } }</style>');

      win.document.write($("#sorderpad").html());

      win.document.write('</body></html>');

      if (is_chrome) {
         setTimeout(function() { // wait until all resources loaded
            win.document.close(); // necessary for IE >= 10
            win.focus(); // necessary for IE >= 10
            win.print(); // change window to winPrint
            win.close(); // change window to winPrint
         }, 1000);
       } else {
            win.document.close(); // necessary for IE >= 10
            win.focus(); // necessary for IE >= 10
            win.print();
            win.close();
       }

    });

});
