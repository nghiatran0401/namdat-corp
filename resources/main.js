// video background
var tag = document.createElement('script');
tag.src = 'https://www.youtube.com/player_api';
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
var tv,
    playerDefaults = {autoplay: 0, autohide: 1, modestbranding: 0, rel: 0, showinfo: 0, controls: 0, disablekb: 1, enablejsapi: 0, iv_load_policy: 3};
var vid = [
  {'videoId': VIDEOID, 'startSeconds': 0, 'endSeconds': 105, 'suggestedQuality': 'hd720'}, // nine worlds
  {'videoId': VIDEOID, 'startSeconds': 0, 'endSeconds': 194, 'suggestedQuality': 'hd720'}, // icebike adventures
  {'videoId': VIDEOID, 'startSeconds': 0, 'endSeconds': 204, 'suggestedQuality': 'hd720'}, // reykjavik rocks
  {'videoId': VIDEOID, 'startSeconds': 0, 'endSeconds': 150, 'suggestedQuality': 'large'}, // inspired by iceland
  {'videoId': VIDEOID, 'startSeconds': 791, 'endSeconds': 978, 'suggestedQuality': 'hd720'}, // highlands
  {'videoId': VIDEOID, 'startSeconds': 0, 'endSeconds': 345, 'suggestedQuality': 'hd720'}, // mammut
  {'videoId': VIDEOID, 'startSeconds': 465, 'endSeconds': 657, 'suggestedQuality': 'hd720'} // sigur ros
],
    randomvid = Math.floor(Math.random() * (vid.length - 1 + 1));

function onYouTubePlayerAPIReady(){
  tv = new YT.Player('tv', {events: {'onReady': onPlayerReady, 'onStateChange': onPlayerStateChange}, playerVars: playerDefaults});
}

function onPlayerReady(){
  tv.loadVideoById(vid[randomvid]);
  tv.mute();
}

function onPlayerStateChange(e) {
  if (e.data === 1){
    $('#tv').addClass('active');
  } else if (e.data === 0){
    tv.seekTo(vid[randomvid].startSeconds)
  }
}

function vidRescale(){

  var w = $(window).width()+200,
      h = $(window).height()+200;

  if (w/h > 16/9){
    tv.setSize(w, w/16*9);
    $('.tv .screen').css({'left': '0px'});
  } else {
    tv.setSize(h/9*16, h);
    $('.tv .screen').css({'left': -($('.tv .screen').outerWidth()-w)/2});
  }
}

$(window).on('load resize', function(){
  vidRescale();
});

$('.hi span').on('click', function(){
  $('#tv').toggleClass('mute');
  if($('#tv').hasClass('mute')){
    tv.mute();
    $(this).siblings('i').html('unmute');
  } else {
    tv.unMute();
    $(this).siblings('i').html('mute');
  }
});
$('.navbar-toggler').click(function(){
    $(this).toggleClass('toggle_menu');
    $(this).parents('body').toggleClass('active_menu');
    $('.modal-backdrop').hide();
});

// scroll add class
$(function() {
  var header = $("header");
  $(window).scroll(function() {    
      var scroll = $(window).scrollTop();
      if (scroll >= 50) {
          header.addClass("scrolled");
      } else {
          header.removeClass("scrolled");
      }
  });

});
  // $('form.on .toggle_content').hide();
$('.toggle_parent .toggle_btn').on('click', function (e) {
    $(this).closest(".toggle_parent").find(".on").removeClass('on').find('> .toggle_content').slideToggle();
    $(this).closest(".toggle_parent").toggleClass("on");
    $(this).closest(".toggle_parent").find('> .toggle_content').slideToggle(100);
    $(this).closest(".toggle_parent").siblings().removeClass('on').find('> .toggle_content').slideUp(100);
    e.preventDefault();
    e.stopPropagation()
});
  (function($) {
    $('#search-button').on('click', function(e) {
      if($('#header').hasClass('active_search')) {
        e.preventDefault();
        $('#header').removeClass('active_search')
        return false;
      }
    });
    
    $('#hide-search-input-container').on('click', function(e) {
      e.preventDefault();
      $('#header').addClass('active_search')
      return false;
    });
    
  })(jQuery);

  var scrollTop = $(".scrollTop");
  $(window).scroll(function() {
    var topPos = $(this).scrollTop();
    if (topPos > 100) {
      $(scrollTop).css("opacity", "1");

    } else {
      $(scrollTop).css("opacity", "0");
    }

  }); 
  $(scrollTop).click(function() {
    $('html, body').animate({
      scrollTop: 0
    }, 100);
    return false;
  }); // click() scroll top EMD
// --------------------------
// .slider
// ----------------------------
// $('.reviews .slider').slick({
//     infinite: true,
//     slidesToShow: 1,
//     speed: 800,
//     autoplay: true,
//     focusOnSelect: false,
//     // fade: true,
//     arrows: true,
//     // dots: true,
// });
$('.news .slider').slick({
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    focusOnSelect: false,
    autoplay: true,
    arrows: false,
    dots: true,
    responsive: [{
        breakpoint: 787,
        settings: {
            slidesToShow: 2,
        }
    },{
        breakpoint: 480,
        settings: {
            slidesToShow: 1,
            centerMode: true,
            centerPadding: '40px',
        }
    }]
});
$('.clients .slider').slick({
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  focusOnSelect: false,
  autoplay: true,
  arrows: true,
  dots: true,
  responsive: [{
      breakpoint: 787,
      settings: {
          slidesToShow: 2,
      }
  },{
      breakpoint: 480,
      settings: {
          slidesToShow: 2,
          centerMode: true,
          centerPadding: '0',
      }
  }]
});
$('.packaging .slider').slick({
  infinite: true,
  slidesToShow: 2,
  slidesToScroll: 1,
  autoplay: true,
  focusOnSelect: false,
  autoplay: true,
  arrows: true,
  dots: true,
  responsive: [{
      breakpoint: 480,
      settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: '40px',
      }
  }]
});

$('.product_detail .product_main').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  dots: false,
  fade: true,
  asNavFor: '.product_thum'
});
$('.product_detail .product_thum').slick({
  slidesToShow: 5,
  slidesToScroll: 1,
  asNavFor: '.product_main',
  dots: false,
  arrows: false,
  // centerMode: true,
  focusOnSelect: true,
});

// video
// $('.btn_modal_video').click(function(){
//     var var_src = $(this).attr('data-src');
//     $('#modal_video iframe').attr('src', var_src);
// });
// $('.btn-close').click(function(){
//     $('#modal_video iframe').attr('src', "");
// });
//  /* -------------------------------
//     video
//     --------------------------------- */
// $('.video_production').each(function() {
//     var src = $(this).find('iframe').attr('src');
//     $(this).find('iframe').attr('data-src', src).attr('src', ' ');
//     $(this).on('click', function() {
//         $(this).addClass('show');
//         $(this).find('iframe').show().attr('src', src);
//         $('.img_bg').fadeOut(1500);
//     });
// })
// $(document).ready(function(){
//     function refreshCardHeight(){
//       var maxHeight = 0;
//       $(".history .content").css('height', '');
//       $(".history .content").each(function(){
//         if ($(this).height() > maxHeight) { 
//           maxHeight = $(this).height(); 
//         }
//       });
//        $(".history .content").height(maxHeight);
//     }
//     refreshCardHeight();
//     $( window ).resize(function() {
//       refreshCardHeight();
//     });
  
//   }); 

// height alqua
function MatchHeight() {
    $('.match')
      .matchHeight({})
    ;
  }
  $(document).ready(function() {
    MatchHeight(); 
  });

// fade in scroll animation
$(document).ready(function() {
    // Whenever the window is scrolled ... 
    $(window).scroll( function(){
        // Check the location of the object
        $('.fade-in').each( function(i){
            var bottom_of_object = $(this).offset().top + $(this).outerHeight();
            var bottom_of_window = $(window).scrollTop() + $(window).height();
            
            // If the object is inside the window, fade it in!
            if( bottom_of_window > bottom_of_object ){
                $(this).animate({'opacity':'1'},1000);
            }
        }); 
    });
})
    
