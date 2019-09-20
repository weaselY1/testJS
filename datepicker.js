$(document).ready(function() {

  texmonth = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

$('body').on('click', '.datpick00 input', function(evt) {
  datpicke('datpick00');
});
$('body').on('click', '.datpick00 .prev-mth', function() {
  prvmonDP('datpick00');
});
$('body').on('click', '.datpick00 .next-mth', function() {
  nexmonDP('datpick00');
});
$('body').on('click', '.datpick00 .day', function() {

  pickdayDP('datpick00', $(this).text());

});
$('body').on('click', '*', function(evt) {
    if(evt.target.class == "months")
        return;
    if($(evt.target).closest('.months').length) //For descendants of menu_content being clicked, remove this check if you do not want to put constraint on descendants.
       return;
    if(evt.target.class == "SO01")
       return;
     if($(evt.target).closest('.SO01').length) //For descendants of menu_content being clicked, remove this check if you do not want to put constraint on descendants.
        return;
    $(".datpick00").css("z-index", "5");
    $(".datpick00 .dates").removeClass("active");
});

$('body').on('click', '.datpick01 input', function(evt) {
  datpicke('datpick01');
});
$('body').on('click', '.datpick01 .prev-mth', function() {
  prvmonDP('datpick01');
});
$('body').on('click', '.datpick01 .next-mth', function() {
  nexmonDP('datpick01');
});
$('body').on('click', '.datpick01 .day', function() {

  pickdayDP('datpick01', $(this).text());

});
$('body').on('click', '*', function(evt) {
    if(evt.target.class == "months")
        return;
    if($(evt.target).closest('.months').length) //For descendants of menu_content being clicked, remove this check if you do not want to put constraint on descendants.
       return;
    if(evt.target.class == "SO014")
       return;
     if($(evt.target).closest('.SO014').length) //For descendants of menu_content being clicked, remove this check if you do not want to put constraint on descendants.
        return;
    $(".datpick01").css("z-index", "5");
    $(".datpick01 .dates").removeClass("active");
});


  ////////////////////////////////////////////////
  $('body').on('click', '.datpick1 input', function(evt) {
    datpicke('datpick1');
  });
  $('body').on('click', '.datpick1 .prev-mth', function() {
    prvmonDP('datpick1');
  });
  $('body').on('click', '.datpick1 .next-mth', function() {
    nexmonDP('datpick1');
  });
  $('body').on('click', '.datpick1 .day', function() {

    pickdayDP('datpick1', $(this).text())

  });
  $('body').on('click', '*', function(evt) {
      if(evt.target.class == "months")
          return;
      if($(evt.target).closest('.months').length) //For descendants of menu_content being clicked, remove this check if you do not want to put constraint on descendants.
         return;
      if(evt.target.class == "dvip1")
         return;
       if($(evt.target).closest('.dvip1').length) //For descendants of menu_content being clicked, remove this check if you do not want to put constraint on descendants.
          return;
      $(".datpick1").css("z-index", "5");
      $(".datpick1 .dates").removeClass("active");
  });

  $('body').on('click', '.datpick2 input', function(evt) {
    datpicke('datpick2');
  });
  $('body').on('click', '.datpick2 .prev-mth', function() {
    prvmonDP('datpick2');
  });
  $('body').on('click', '.datpick2 .next-mth', function() {
    nexmonDP('datpick2');
  });
  $('body').on('click', '.datpick2 .day', function() {

    pickdayDP('datpick2', $(this).text())

  });
  $('body').on('click', '*', function(evt) {
      if(evt.target.class == "months")
          return;
      if($(evt.target).closest('.months').length) //For descendants of menu_content being clicked, remove this check if you do not want to put constraint on descendants.
         return;
      if(evt.target.class == "dvip2")
         return;
       if($(evt.target).closest('.dvip2').length) //For descendants of menu_content being clicked, remove this check if you do not want to put constraint on descendants.
          return;
      $(".datpick2").css("z-index", "5");
      $(".datpick2 .dates").removeClass("active");
  });

  function pickdayDP(para, dpick) {
    var monint1 = window['monthA'+ para] + 1;
    dateinp = dpick + '/' + monint1 + '/' + window['yearA'+ para];
    //  textbox ที่แสดงวันที่เลือก **ตัวอย่างคือ .SO014
    $('.' + para + ' input').val(dateinp);
    $('.' + para).css("z-index", "5");
    $('.' + para + ' .dates').removeClass("active");
  };
  function prvmonDP(para){
    window['monthA'+ para]--;
    if (window['monthA'+ para] < 0) {
      window['monthA'+ para] = 11;
      window['yearA'+ para]--;
    }
    $('.' + para + ' .mth').text(texmonth[window['monthA'+ para]] + '-' + window['yearA'+ para]);
    $('.' + para + ' .days').html('');
    for (let i = 0; i < montoday(window['monthA'+ para], window['yearA'+ para], para); i++) {
      dayint = i + 1;
      $('.' + para + ' .days').append($('<div class="day">' + dayint + '</div>'));
    }
  };
  function nexmonDP(para){
    window['monthA'+ para]++;
    if (window['monthA'+ para] > 11) {
      window['monthA'+ para] = 0;
      window['yearA'+ para]++;
    }
    $('.' + para + ' .mth').text(texmonth[window['monthA'+ para]] + '-' + window['yearA'+ para]);
    $('.' + para + ' .days').html('');
    for (let i = 0; i < montoday(window['monthA'+ para], window['yearA'+ para], para); i++) {
      dayint = i + 1;
      $('.' + para + ' .days').append($('<div class="day">' + dayint + '</div>'));
    }
  };
  function datpicke(para){
    window['dateA'+ para] = new Date();
    window['dayA'+ para] = window['dateA'+ para].getDate();
    window['monthA'+ para] = window['dateA'+ para].getMonth();
    window['yearA'+ para] = window['dateA'+ para].getFullYear();
    $('.' + para + ' .dates').remove();
    $('.' + para).css("z-index", "");
    $('.' + para).append($('' +
    '<div class="dates" style="">' +
      '<div class="months" style="">' +
        '<div class="arrows prev-mth"> << </div>' +
        '<div class="mth">  </div>' +
        '<div class="arrows next-mth"> >> </div>' +
      '</div>' +
      '<div class="days">' +
      '</div>' +
    '</div>'
    ));
    $('.' + para).css("z-index", "20");
    $('.' + para + ' .mth').text(texmonth[window['monthA'+ para]] + '-' + window['yearA'+ para]);
    $('.' + para + ' .days').html('');
    for (let i = 0; i < montoday(window['monthA'+ para], window['yearA'+ para], para); i++) {
      dayint = i + 1;
      $('.' + para + ' .days').append($('<div class="day">' + dayint + '</div>'));
    }
    $('.' + para + ' .dates').addClass("active");
  };
  function montoday(mon, yea, para){
    var month30 = [3, 5, 8, 10];
    if (mon == 1 && yea % 4 != 0) {
      amount_days = 28;
      $('.' + para + ' .days').css("line-height", "42.5px");
    }else if (mon == 1 && year% 4 == 0) {
      amount_days = 29;
      $('.' + para + ' .days').css("line-height", "34px");
    }else if (month30.indexOf(mon) > -1) {
      amount_days = 30;
      $('.' + para + ' .days').css("line-height", "34px");
    }else {
      amount_days = 31;
      $('.' + para + ' .days').css("line-height", "34px");
    }
    return amount_days;
  };

});
