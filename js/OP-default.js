 $(document).ready(function () {
 // initialise

    $('#intro-page button').click(function() {
        $('#intro-page').fadeOut(500); 
    });

    $("#intro-page").click(function(){
        $('#intro-page').fadeOut(500); 
    }).children().click(function(e) {
        return false;
    });
        
    $(".headerButton").click(function() {
        $('#intro-page').fadeIn(500);
    });
    
});

       
 