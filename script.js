$(document).ready(function() {
  $(".menu-toggle").click(function() {
    $("#nav-menu").slideToggle(300);
  });

  $(".container").hide().fadeIn(800);

  $("#contactForm").submit(function(e) {
    e.preventDefault();
    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let message = $("#message").val().trim();

    if (name === "" || email === "" || message === "") {
      alert("Please fill in all fields.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Please enter a valid email address.");
      return;
    }

    alert("Message sent successfully!");
    $("#contactForm")[0].reset();
  });

$(document).on('input', '#liveSearch', function(){
  var q = $(this).val().toLowerCase();
  $('.search-item').each(function(){
    var t = ($(this).data('title') || '').toLowerCase();
    $(this).toggle(t.indexOf(q) !== -1);
  });
});

$(document).on('click', '.filter-btn', function(){
  var f = $(this).data('filter');
  $('.g-item').each(function(){
    var cat = $(this).data('cat');
    if(f === 'all' || cat === f){ $(this).fadeIn(150); } else { $(this).fadeOut(150); }
  });
});
$(document).on('click', '.g-item', function(){
  var src = $(this).attr('src');
  $('#lightboxImg').attr('src', src);
  if (typeof bootstrap !== 'undefined'){
    var m = new bootstrap.Modal(document.getElementById('lightbox'));
    m.show();
  }
});

function emailValid(x){
  var rx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  return rx.test(x);
}
function strength(p){
  var s = 0;
  if(p.length >= 8) s++;
  if(/[A-Z]/.test(p)) s++;
  if(/\d/.test(p)) s++;
  if(/[^\w\s]/.test(p)) s++;
  if(s<=1) return 'Weak';
  if(s===2) return 'Medium';
  if(s===3) return 'Strong';
  return 'Very strong';
}

$(document).on('input', '#password', function(){
  $('#pwdHint').text('Strength: ' + strength($(this).val()));
});
$(document).on('input', '#confirm', function(){
  var ok = $('#password').val() === $(this).val();
  $('#confirmHint').toggle(!ok);
});

$(document).on('click','#confirmSend', function(){
  alert('Form sent (demo)');
  if (typeof bootstrap !== 'undefined'){
    var mm = bootstrap.Modal.getInstance(document.getElementById('confirmModal'));
    if(mm) mm.hide();
  }
});

$('#contactForm').on('submit', function(e){
  var hasPwd = $('#password').length > 0;
  if(hasPwd){
    var em = $('#email').val().trim();
    var p = $('#password').val();
    var c = $('#confirm').val();
    if(!emailValid(em)){
      e.preventDefault();
      alert('Please enter a valid email (example@mail.com).');
      return;
    }
    if(p !== c){
      e.preventDefault();
      alert('Passwords do not match.');
      return;
    }
    if(p.length < 8){
      e.preventDefault();
      alert('Password must be at least 8 characters.');
      return;
    }
  }
});

var items = [
  {id:1,title:'Tour A',price:100},
  {id:2,title:'Tour B',price:150},
  {id:3,title:'Tour C',price:120}
];
var sortKey = 'title', sortAsc = true;

function renderTable(){
  if(!$('#crudTable').length) return; // если не на той странице
  var q = ($('#crudSearch').val()||'').toLowerCase();
  var data = items.filter(function(i){ return i.title.toLowerCase().indexOf(q)!==-1; });
  data.sort(function(a,b){
    var A=a[sortKey], B=b[sortKey];
    if(typeof A==='string'){ A=A.toLowerCase(); B=B.toLowerCase(); }
    if(A===B) return 0;
    return sortAsc ? (A>B?1:-1) : (A<B?1:-1);
  });
  var tb = $('#crudTable tbody');
  tb.empty();
  data.forEach(function(i){
    var tr = $(
      '<tr data-id="'+i.id+'">'+
        '<td contenteditable="true" class="cell-title">'+i.title+'</td>'+
        '<td contenteditable="true" class="cell-price">'+i.price+'</td>'+
        '<td>'+
          '<button class="btn btn-sm btn-outline-warning btn-save">Save</button> '+
          '<button class="btn btn-sm btn-outline-danger btn-del">Delete</button>'+
        '</td>'+
      '</tr>'
    ).hide();
    tb.append(tr);
    tr.slideDown(150);
  });
}
renderTable();

$(document).on('click', '#addItem', function(e){
  if(!$('#crudTable').length) return;
  e.preventDefault();
  var t = $('#itemTitle').val().trim();
  var p = parseFloat($('#itemPrice').val());
  if(!t || isNaN(p)) return;
  items.push({id:Date.now(), title:t, price:p});
  $('#itemTitle').val(''); $('#itemPrice').val('');
  renderTable();
});

$(document).on('click', '.btn-del', function(){
  var id = +$(this).closest('tr').data('id');
  var row = $(this).closest('tr');
  row.fadeOut(150, function(){
    items = items.filter(function(i){ return i.id!==id; });
    renderTable();
  });
});

$(document).on('click', '.btn-save', function(){
  var tr = $(this).closest('tr');
  var id = +tr.data('id');
  var t = tr.find('.cell-title').text().trim();
  var p = parseFloat(tr.find('.cell-price').text().trim())||0;
  var it = items.find(function(i){ return i.id===id; });
  if(it){ it.title=t; it.price=p; tr.addClass('table-success'); setTimeout(function(){ tr.removeClass('table-success'); }, 400); }
});

$(document).on('click', '.sortable', function(){
  sortKey = $(this).data('sort');
  sortAsc = !sortAsc;
  renderTable();
});

$(document).on('input', '#crudSearch', renderTable);

});