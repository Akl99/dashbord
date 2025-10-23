let  sidebar_toggle = document.getElementById("sidebar-toggle");
let  sidebar = document.getElementById("sidebar");
let  content = document.getElementById("content");

// الحصول على العرض الفعلي للشريط الجانبي

sidebar_toggle.addEventListener("click" , () => {
    let sidebarRight = window.getComputedStyle(sidebar).right; //الحصول على القيمة الفعلية

    if(window.innerWidth > 767) {
        //اجهزة الحاسوب يتم إزاحة المحتوى
        if(sidebarRight === "0px") {
            sidebar.style.right = "-250px";
            content.style.marginRight ="0";
        }
        else {
            sidebar.style.right = "0";
            content.style.marginRight = "250px";
        }
     
    } else {
        //للجوال لا يتم إزاحة المحتوى فقط يظهر الشريط فوقه
        if (sidebarRight=== "0px") {
            sidebar.style.right = "-250px";
        }
        else {
            sidebar.style.right ="0";
        }
    }

});







// الحصول على العرض الفعلي للشريط الجانبي
// sidebar_toggle.addEventListener("click",() => {
//     let sidebarwidth = window.getComputedStyle(sidebar).width;
//     if(sidebarwidth == "250px"){
//         sidebar.style.width = "0";
//         content.style.marginRight = "0";

//     } else {
//         sidebar.style.width = "250px";
//         content.style.marginRight = "250px";
//     }
// });



// اخفاء واظهار قائمة الرسائل
let massagescontainer = document.getElementById('massages-container');
let massagesarea = document.getElementById('massages-area');
massagescontainer.addEventListener("click" , function(){

    massagesarea.style.display = massagesarea.style.display === "block" ? "none" : "block" ;
});

// new DataTable('#example');

new DataTable('#example', {

    responsive: true,
    
    buttons: [
        {
            extend: 'copy',
            text:'نسخ'
        } , 
        { extend: 'excel',
            text:'اكسل'
        } , 
        { extend: 'pdf',
            text:'ملف pdf'
        } ,
        { extend: 'print',
            text:'طباعة'
        } ,
        
       
    ],
    layout: {
        topStart: 'buttons'
    }
});



