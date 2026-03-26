var menHead = document.querySelector(".menu-head")
var rightheader = document.querySelector(".right-header ul")
var usingnav = document.querySelector(".usingnav")
var header = document.querySelector("header")
menHead.addEventListener(
    "click",
    function(){
        rightheader.classList.toggle("top-up")
    }
)

$('.sliding-br').slick({
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1
      }
    }
  ]
});

window.addEventListener(
    "scroll",
    function(){
        if(scrollY>=60){
         usingnav.classList.add("usednav")
         header.classList.add("header-using")

        }else{
         usingnav.classList.remove("usednav")
         header.classList.remove("header-using")

        
        }
        
    }
)