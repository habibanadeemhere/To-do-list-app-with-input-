

var li = document.getElementById('list')
var input = document.getElementById('usertask')


function btnclick() {
    li.innerHTML += '<li>' + input.value + '</li>';
    input.value = ""
}



