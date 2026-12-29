$(function () {
  $("#cars").on("click", ".order", function () {
    $("#model").val($(this).data("model"));
    $("html, body").animate({ scrollTop: $("#ariza").offset().top }, 500);
  });

  $("#form").on("submit", function (e) {
    e.preventDefault();
    const form = this;
    $.post(form.action, $(form).serialize(), null, "json")
      .done(function (res) {
        $("#message").text(res.xabar);
        if (res.ok) form.reset();
      })
      .fail(function () {
        $("#message").text("Ariza yuborilmadi. Saytni PHP serverda oching.");
      });
  });
});
