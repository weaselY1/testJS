$(document).ready(function() {
  $("#clicklog").click(function() {



      var prom01 =  new Promise(function(resolve) {
        namefield = $("#namefield").val();
        passfield = $("#passfield").val();
        var order = {
          name: "generateToken",
          param: {user: namefield, pass: passfield}
        }
        var enjorder = JSON.stringify(order);
        resolve(enjorder)
      });

      prom01.then(val => $.ajax({
        url:'http://192.168.1.63/APIphpjwt/',
        type:'POST',
        data: val,
        contentType:'application/json',
        dataType:'json',
        success: (function(resItem){

            try {
                if (resItem['response']['status'] == "200") {
                  sessionStorage.setItem("jwtk", resItem['response']['result'].token);
                  sessionStorage.setItem("uname", namefield);
                  window.location.replace("index.html");
                }else {
                  alert(resItem['response']['result']);
                }
            }
            catch(err) {  //We can also throw from try block and catch it here
                alert(resItem['error']['message']);
            }

        }),
        error: function(jqXHR, exception) {
            sessionStorage.clear();
            alert("Error, Check your network and Try it agian.");
        }
      }));
  });
});
