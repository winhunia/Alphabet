 $(document).ready(function () {
 // initialise

    $('#intro-page button').click(function() {
        $('#intro-page').fadeOut(500); 
        $('.example-draggable,.example-dropable,#mouse,#pulse1,#pulse2').removeClass('animated');
    });

    $("#intro-page").click(function(){
        $('#intro-page').fadeOut(500); 
        $('.example-draggable,.example-dropable,#mouse,#pulse1,#pulse2').removeClass('animated');
        }).children().click(function(e) {
            return false;
    });
        
    $(".headerButton").click(function() {
        $('#intro-page').fadeIn(500);
        $('.example-draggable,.example-dropable,#mouse,#pulse1,#pulse2').addClass('animated');
    });
    
});

       
 