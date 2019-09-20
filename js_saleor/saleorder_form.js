$(document).ready(function() {


    async function listload(varTab, authori){
            return $.ajax({
              url:'http://192.168.1.63/APIphpjwt/',
              type:'POST',
              data: varTab,
              beforeSend: function (xhr) { xhr.setRequestHeader('Authorization', authori); },
              contentType:'application/json',
              dataType:'json',
              cache: false,
              error: function(jqXHR, exception) {
                alert("Error, Check your network and Try it agian.");
                return;
              }
            }).then( res => { resar = res } );
    };

    async function runallfetsof(indesof) {
          if (indesof == "cu") {
            await fetculist();
          }else if (indesof == "sk") {
            await fetskulist();
          }else if (indesof == "cs") {
            await fetcslist();
          }else if (indesof == "lid") {
            await fetlidlist();
          }else if (indesof == "nd") {
            await fetnwdwlist();
          }else if (indesof == "ot") {
            await fetotherlist();
          }
    };
    async function fetculist() {
          resar = "";
          await listload(enjorderTab, authori);
          try {
            var statres = resar['response']['status'];
            if (statres == "200") {
              resArr = resar['response']['result'];
              sessionStorage.setItem("datab", JSON.stringify(resArr));
              window['globalCU'] = resArr;
              boolsof = true;
            }else {
              alert("App got some error.")
              boolsof = false;
              return;
            }
          } catch (e) {
            alert("Error, Its got some error.");
            if (resar['error']['status'] == "301") {
              sessionStorage.clear();
              window.location.replace("login.html");
            }else {
              alert("Error, Its got some error.");
              boolsof = false;
              return;
            }
          }
    };
    async function fetskulist() {
          resar = "";
          await listload(enjorderTabB, authori);
          try {
            var statresB = resar['response']['status'];
            if (statresB == "200") {
              resArrB = resar['response']['result'];
              sessionStorage.setItem("databB", JSON.stringify(resArrB));
              window['globalSKU'] = resArrB;
              boolsof = true;
            }else {
              alert("App got some error.")
              boolsof = false;
              return;
            }
          } catch (e) {
            alert("Error, Its got some error.");
            if (resar['error']['status'] == "301") {
              sessionStorage.clear();
              window.location.replace("login.html");
            }else {
              alert("Error, Its got some error.");
              boolsof = false;
              return;
            }
          }
    };
    async function fetcslist() {
          resar = "";
          await listload(enjorderTabC, authori);
          try {
            var statresC = resar['response']['status'];
            if (statresC == "200") {
              resArrC = resar['response']['result'];
              sessionStorage.setItem("databC", JSON.stringify(resArrC));
              window['globalCS'] = resArrC;
              boolsof = true;
            }else {
              alert("App got some error.")
              boolsof = false;
              return;
            }
          } catch (e) {
            alert("Error, Its got some error.");
            if (resar['error']['status'] == "301") {
              sessionStorage.clear();
              window.location.replace("login.html");
            }else {
              alert("Error, Its got some error.");
              boolsof = false;
              return;
            }
          }
    };
    async function fetlidlist() {
          resar = "";
          await listload(enjorderTabD, authori);
          try {
            var statresD = resar['response']['status'];
            if (statresD == "200") {
              resArrD = resar['response']['result'];
              sessionStorage.setItem("databD", JSON.stringify(resArrD));
              window['globallid'] = resArrD;
              boolsof = true;
            }else {
              alert("App got some error.")
              boolsof = false;
              return;
            }
          } catch (e) {
            alert("Error, Its got some error.");
            if (resar['error']['status'] == "301") {
              sessionStorage.clear();
              window.location.replace("login.html");
            }else {
              alert("Error, Its got some error.");
              boolsof = false;
              return;
            }
          }
    };
    async function fetnwdwlist() {
          resar = "";
          await listload(enjorderTabE, authori);
          try {
            var statresE = resar['response']['status'];
            if (statresE == "200") {
              resArrE = resar['response']['result'];
              sessionStorage.setItem("databE", JSON.stringify(resArrE));
              window['globalnwdw'] = resArrE;
              boolsof = true;
            }else {
              alert("App got some error.")
              boolsof = false;
              return;
            }
          } catch (e) {
            alert("Error, Its got some error.");
            if (resar['error']['status'] == "301") {
              sessionStorage.clear();
              window.location.replace("login.html");
            }else {
              alert("Error, Its got some error.");
              boolsof = false;
              return;
            }
          }
    };
    async function fetotherlist() {
          resar = "";
          await listload(enjorderTabF, authori);
          try {
            var statresF = resar['response']['status'];
            if (statresF == "200") {
              resArrF = resar['response']['result'];
              sessionStorage.setItem("databF", JSON.stringify(resArrF));
              window['globalother'] = resArrF;
              boolsof = true;
            }else {
              alert("App got some error.")
              boolsof = false;
              return;
            }
          } catch (e) {
            alert("Error, Its got some error.");
            if (resar['error']['status'] == "301") {
              sessionStorage.clear();
              window.location.replace("login.html");
            }else {
              alert("Error, Its got some error.");
              boolsof = false;
              return;
            }
          }
    };



    $("#saleorderform").click(async function() {

              $("#Main").html("");
              boolsof = null;
              arrsoindef = ["cu", "sk", "cs", "lid", "nd", "ot"]
              for (soidef in arrsoindef ) {
                  await runallfetsof(arrsoindef[soidef]);
                  if (!boolsof) {
                    return;
                  };
              };


              var datab = globalCU;
              var datab0 = globalSKU;
              var datab1 = globalCS;
              var datab2 = globallid;
              var datab3 = globalnwdw;
              var datab4 = globalother;

              sop = "";
              for(let i in datab){
                b = parseInt(i) + 1;
                sop = sop + '<option class="optreset" style="text-align-last:center;" value="' + b +'">' + datab[i].name + '</option>';
              };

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


              $("#Main").html('<div class="row" id="sorderpad" style="padding: 0px; margin-left: 0px;">' +
                      '<div class="col-xs-11 boxy roxy" align="center"  style="height: 10px;">     </div>' +
                      '<div class="col-xs-1" align="center"  style="height: 10px;">      </div>' +
                      '<div class="col-xs-5 loxy" style="height: 64px; font-size: 28px; padding-top: 10px;" align="center">SALES ORDER</div>' +
                      '<div class="col-xs-3" style="padding: 0px; height: 64px;" align="center">' +
                        '<div class="col-xs-12" style="height: 20px; background: #b3ddff;" align="right">Date :</div>' +
                        '<div id="" class="col-xs-12" align="center" style="height: 2px; background: #b3ddff;">       </div>' +
                        '<div class="col-xs-12" style="height: 20px; background: #b3ddff;" align="right">No. :</div>' +
                        '<div id="" class="col-xs-12" align="center" style="height: 2px; background: #b3ddff;">       </div>' +
                        '<div class="col-xs-12" style="height: 20px; background: #b3ddff;" align="right">P.O. Ref. :</div>' +
                      '</div>' +
                      '<div class="col-xs-3 roxy" style="padding: 0px; height: 64px;" align="center">' +
                        '<div class="col-xs-12 SO11 datpick00" style="height: 20px; padding: 0px;" align="center"" id="">       <input class="SO01" data-date-format="dd/mm/yyyy" style="text-align-last:center; margin: 0 auto; width : 100%; height: 100%;" type="text" name="" value="" id="">   <span class="SO21 printspan" style="text-align:left; display:none;"></span>    </div>' +
                        '<div id="" class="col-xs-12" align="center" style="height: 2px; background: #b3ddff;">       </div>' +
                        '<div class="col-xs-12 SO12" style="height: 20px; padding: 0px;" align="left" id="">       <input class="SO02" style="text-align-last:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="" id="">   <span class="SO22 printspan" style="text-align:left; display:none;"></span>    </div>' +
                        '<div id="" class="col-xs-12" align="center" style="height: 2px; background: #b3ddff;">       </div>' +
                        '<div class="col-xs-12 SO13" style="height: 20px; padding: 0px; z-index: 2;" align="center" id="">       <select class="SO03" style="width: 100%;" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option value=""></option></select>    <span class="SO23 printspan" style="text-align:left; display:none;"></span>   </div>' +
                      '</div>' +
                      '<div class="col-xs-1" style="height: 64px;" align="center">      </div>' +
                      '<div class="col-xs-11 loxy roxy" align="center"  style="height: 10px;">      </div>' +
                      '<div class="col-xs-1" align="center"  style="height: 10px;">      </div>' +
                      '<div class="col-xs-11 loxy roxy" align="center"  style="height: 140px; padding: 0px;">' +
                        '<div class="col-xs-4" align="left" style="height: 20px;">   P.V.T. FOODS INDUSTRIES   </div><div class="col-xs-2" align="center" style="height: 20px; background: #b3ddff;">    Customer:    </div><div class="col-xs-1" align="center" style="height: 20px; background: #b3ddff;">      </div><div class="col-xs-5 SO14" align="center" style="height: 20px; padding: 0px; z-index: 1;" id="">   <select class="SO04" style="width: 100%; text-indent: 8px; text-align-last:left;" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option style="height: 20px;" value="0"></option>' + sop + '</select>   <span class="SO24 printspan" style="text-align:left; padding-left: 15px; display:none;"></span>   </div>' +
                        '<div class="col-xs-4" align="left" style="height: 20px;">   123/2 Moo. 14 Narerk   </div><div class="col-xs-2 SO15" align="center" style="height: 20px; background: #b3ddff;">      </div><div class="col-xs-1" align="center" style="height: 20px; background: #b3ddff;">      </div><div class="col-xs-5 SO16" align="left" style="height: 20px;">      </div>' +
                        '<div class="col-xs-4" align="left" style="height: 20px;">   Panusnikom ,Chonburi   </div><div class="col-xs-3" align="center" style="height: 20px; background: #b3ddff;">      </div><div class="col-xs-5 SO17" align="left" style="height: 20px;">      </div>' +
                        '<div class="col-xs-4" align="left" style="height: 20px;">   Thailand 20240   </div><div class="col-xs-3" align="center" style="height: 20px; background: #b3ddff;">      </div><div class="col-xs-5 SO18" align="left" style="height: 20px;">      </div>' +
                        '<div class="col-xs-4" align="left" style="height: 20px;">   Phone : +66 38 209 335   </div><div class="col-xs-2" align="center" style="height: 20px; background: #b3ddff;">      </div><div class="col-xs-1" align="center" style="height: 20px; background: #b3ddff;">   Tel.:   </div><div class="col-xs-5 SO19" align="left" style="height: 20px;">      </div>' +
                        '<div class="col-xs-4" align="left" style="height: 20px;">   Fax : +66 38 209 372   </div><div class="col-xs-2" align="center" style="height: 20px; background: #b3ddff;">      </div><div class="col-xs-1" align="center" style="height: 20px; background: #b3ddff;">   Fax:   </div><div class="col-xs-5 SO110" align="left" style="height: 20px;">      </div>' +
                        '<div class="col-xs-4" align="left" style="height: 20px;">   E-mail : info@pvtfoods.com   </div><div class="col-xs-3" align="center" style="height: 20px; background: #b3ddff;">      </div><div class="col-xs-5 SO111" align="left" style="height: 20px;">      </div>' +
                      '</div>' +
                      '<div class="col-xs-1" align="center"  style="height: 140px;">   <button class="btn btn-default" style="width: 100px;" id="saveSO"> บันทึก </button> <button class="btn btn-default" style="width: 100px; margin-top: 10px;" id="cancelSO"> ยกเลิก </button> <button class="btn btn-default" style="width: 100px; margin-top: 10px;" id="printSO"> พิมพ์ </button>  </div>' +
                      '<div class="col-xs-11 loxy roxy" align="center"  style="height: 30px;">      </div>' +
                      '<div class="col-xs-1" align="center"  style="height: 30px;">      </div>' +
                      '<div class="col-xs-7 boxy" align="center" style="height: 25px;">    SHIPPING INFORMATION   </div>' +
                      '<div class="col-xs-4 boxy roxy" align="center" style="height: 25px;">   BILL WEIGHT NO.   </div>' +
                      '<div class="col-xs-1" align="center" style="height: 25px;">      </div>' +
                      '<div class="col-xs-3 boxy" align="center" style="height: 25px;">   Shipment to   </div>' +
                      '<div class="col-xs-2 boxy" align="center" style="height: 25px;">   Shipping Term   </div>' +
                      '<div class="col-xs-2 boxy" align="center" style="height: 25px;">   Delivery Date   </div>' +
                      '<div class="col-xs-2 boxy" align="center" style="height: 25px;">   Payment Term   </div>' +
                      '<div class="col-xs-2 boxy roxy" align="center" style="height: 25px;">   Credit Term   </div>' +
                      '<div class="col-xs-1" align="center" style="height: 25px;">      </div>' +
                      '<div class="col-xs-3 boxy SO112" align="center" style="height: 25px; padding: 0px;">   <input class="SO012" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">   <span class="SO212 printspan" style="display:none;"></span>   </div>' +
                      '<div class="col-xs-2 boxy SO113" align="center" style="height: 25px; padding: 0px;">   <input class="SO013" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">   <span class="SO213 printspan" style="display:none;"></span>   </div>' +
                      '<div class="col-xs-2 boxy SO114 datpick01" align="center" style="height: 25px; padding: 0px;">   <input class="SO014" data-date-format="dd/mm/yyyy" style="text-align-last:center; margin: 0 auto; width : 100%; height: 100%;" type="text" name="" value="" id="">    <span class="SO214 printspan" style="display:none;"></span>   </div>' +
                      '<div class="col-xs-2 boxy SO115" align="center" style="height: 25px; padding: 0px;">   <input class="SO015" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">   <span class="SO215 printspan" style="display:none;"></span>   </div>' +
                      '<div class="col-xs-2 boxy roxy SO116" align="center" style="height: 25px; padding: 0px;">   <input class="SO016" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">   <span class="SO216 printspan" style="display:none;"></span>   </div>' +
                      '<div class="col-xs-1" align="center" style="height: 25px;">      </div>' +
                      '<div class="col-xs-11 boxy roxy" align="center" style="height: 20px;">      </div>' +
                      '<div class="col-xs-1" align="center" style="height: 20px;">      </div>' +
                      '<div class="col-xs-11 boxy roxy" align="center" style="height: 20px;">   Packing List   </div>' +
                      '<div class="col-xs-1" align="center" style="height: 20px;">      </div>' +
                      '<div class="col-xs-1 boxy" align="center" style="height: 20px;">    QTY.   </div>' +
                      '<div class="col-xs-1 boxy" align="center" style="height: 20px;">   SKU#   </div>' +
                      '<div class="col-xs-5 boxy" align="center" style="height: 20px;">   Descriptions   </div>' +
                      '<div class="col-xs-1 boxy" align="center" style="height: 20px; padding-left: 0px; padding-right: 0px;">   Unit Price   </div>' +
                      '<div class="col-xs-1 boxy" align="center" style="height: 20px;">   Discount   </div>' +
                      '<div class="col-xs-2 boxy roxy" align="center" style="height: 20px;">   Line Total   </div>' +
                      '<div class="col-xs-1" align="center" style="height: 20px;">      </div>' +
                      '<div id="mdetail">' +
                        '<div class="mdet00 mdetail0">' +
                            '<div class="col-xs-1 boxy SO117" align="center" style="height: 110px; padding: 0px;">   <input class="SO017" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">    <span class="SO217 printspan" style="line-height: 110px; display:none;"></span>    </div>' +
                            '<div class="col-xs-1 boxy SO118" align="center" style="height: 110px; padding: 0px;" id="">   <select class="SO018" id="" style="width: 100%; height: 110px;" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option style="height: 20px;" value="0"></option>' + sop0 + '</select>   <span class="SO218 printspan" style="line-height: 110px; display:none;"></span>   </div>' +
                            '<div class="col-xs-5 boxy" align="center" style="height: 110px; padding: 0px;">' +
                              '<div class="col-xs-12 SO119" align="center" style="text-align:left; height: 20px; padding-left: 10px;" id="">   </div>' +
                              '<div id="" class="col-xs-12" align="center" style="height: 2px;">       </div>' +
                              '<div class="col-xs-12 SO120" align="center" style="text-align:left; height: 20px; padding-left: 10px;" id="">   </div>' +
                              '<div id="" class="col-xs-12" align="center" style="height: 2px;">       </div>' +
                              '<div class="col-xs-2" align="left" style="height: 20px; padding-left: 10px; padding-right: 0px;">   Other:   </div>' +
                              '<div class="col-xs-10 SO121" align="center" style="height: 20px; padding: 0px; z-index: 3;" id="">   <select class="SO021" style="width: 100%;" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option value=""></option>' + sop4 + '</select>   <span class="SO221 printspan" style="text-align:left; display:none;"></span>   </div>' +
                              '<div id="" class="col-xs-12" align="center" style="height: 2px;">       </div>' +
                              '<div class="col-xs-2" align="left" style="height: 20px; padding-left: 10px; padding-right: 0px;">   Brand:   </div>' +
                              '<div class="col-xs-4 SO122" align="center" style="height: 20px; padding: 0px;">   <input class="SO022" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">   <span class="SO222 printspan" style="text-align:left; display:none;"></span>   </div>' +
                              '<div class="col-xs-2" align="left" style="height: 20px; padding-left: 10px; padding-right: 0px;">   CanSize:   </div>' +
                              '<div class="col-xs-4 SO123" align="center" style="height: 20px; padding: 0px; z-index: 2;" id="">   <select class="SO023" style="width: 100%;" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option value=""></option>' + sop1 + '</select>   <span class="SO223 printspan" style="text-align:left; display:none;"></span>   </div>' +
                              '<div id="" class="col-xs-12" align="center" style="height: 2px;">       </div>' +
                              '<div class="col-xs-2" align="left" style="height: 20px; padding-left: 10px; padding-right: 0px;">   Lids:   </div>' +
                              '<div class="col-xs-4 SO124" align="center" style="height: 20px; padding: 0px; z-index: 1;" id="">   <select class="SO024" style="width: 100%;" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option value=""></option>' + sop2 + '</select>   <span class="SO224 printspan" style="text-align:left; display:none;"></span>   </div>' +
                              '<div class="col-xs-2" align="left" style="height: 20px; padding-left: 10px; padding-right: 0px;">   Nw/Dw:   </div>' +
                              '<div class="col-xs-4 SO125" align="center" style="height: 20px; padding: 0px; z-index: 1;" id="">   <select class="SO025" style="width: 100%;" id="" onfocus="this.size=5;" onblur="this.size=1;" onchange="this.size=1; this.blur();"><option value=""></option>' + sop3 + '</select>   <span class="SO225 printspan" style="text-align:left; display:none;"></span>   </div>' +
                            '</div>' +
                            '<div class="col-xs-1 boxy SO126" align="center" style="height: 110px; padding: 0px;">   <input class="SO026" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">   <span class="SO226 printspan" style="line-height: 110px; display:none;"></span>    </div>' +
                            '<div class="col-xs-1 boxy SO127" align="center" style="height: 110px; padding: 0px;">   <input class="SO027" style="text-align:center; margin: 0 auto; width : 100%; height  : 100%;" type="text" name="" value="">   <span class="SO227 printspan" style="line-height: 110px; display:none;"></span>    </div>' +
                            '<div class="col-xs-2 boxy roxy" align="center" style="line-height: 110px; height: 110px;">    <div class="SO128" style="text-align: center;"></div>    </div><div class="col-xs-1" align="center" style="height: 110px;">   <button class="btn btn-default" style="width: 100px;" id="adddlist"> เพิ่ม </button>   </div>' +
                        '</div>' +
                      '</div>' +
                      '<div class="col-xs-7 boxy" align="center" style="height: 25px;">   Other Comment and Special Instructions   </div>' +
                      '<div class="col-xs-2 boxy" align="center" style="height: 25px;">   Total   </div>' +
                      '<div class="col-xs-2 boxy roxy SO129" align="center" style="height: 25px;">      </div>' +
                      '<div class="col-xs-1" align="center" style="height: 25px;">       </div>' +
                      '<div class="col-xs-11 boxy roxy SO130" align="center"  style="height: 70px; padding: 0px;">   <textarea class="SO030" style="padding-left: 20px; margin: 0 auto; width : 100%; height  : 100%;">     </textarea>   <span class="SO230 printspan" style="padding-left: 20px; text-align:left; display:none;"></span>   </div>' +
                      '<div class="col-xs-1" align="center"  style="height: 70px;"></div>' +
                      '<div class="col-xs-11 toxy" align="center"  style="height: 70px;">   If you have any questions ,please contact<br>Shipping : booking@pvtfoods.com ,Accounting : account@pvtfoods.com<br>Thank You For Your Business!   </div>' +
                      '<div class="col-xs-1" align="center"  style="height: 70px;"></div>' +
                '</div>');


                $('.SO01').keypress(function (e) {var txt = String.fromCharCode(e.which);if (!txt.match(/[0-9/]/)) {return false;}});
                $('.SO014').keypress(function (e) {var txt = String.fromCharCode(e.which);if (!txt.match(/[0-9/]/)) {return false;}});
                $('.SO02').keypress(function (e) {var txt = String.fromCharCode(e.which);if (!txt.match(/[A-Za-z0-9-/_]/)) {return false;}});
                $('.SO017').keypress(function (e) {var txt = String.fromCharCode(e.which);if (!txt.match(/[0-9]/)) {return false;}});
                $('.SO026').keypress(function (e) {var txt = String.fromCharCode(e.which);if (!txt.match(/[0-9.]/)) {return false;}});
                $('.SO027').keypress(function (e) {var txt = String.fromCharCode(e.which);if (!txt.match(/[0-9.]/)) {return false;}});


    });


});
