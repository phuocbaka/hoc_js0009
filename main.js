
function Validator(options){

    // Hàm thực hiện validate   
    function validate(inputElement, rules) {
      var errorMessage = rules.test(inputElement.value);
      var errorElement = inputElement.parentElement.querySelector('.form-message'); 

        if(errorMessage) {
              errorElement.innerText =  errorMessage;
        } else {
            errorElement.innerText = '';
          }      
    }
    // Lấy element của form
    var formElement = document.querySelector(options.form);
      if (formElement) {
        options.rules.forEach(function(rules) {
        var inputElement = formElement.querySelector(rules.selector);

        if (inputElement) {
          inputElement.onblur = function() {
             validate(inputElement,rules) 
             
          }
        }
      });
    }
}

//định nghĩa rule 
Validator.isRequired = function(selector) {
  return {
    selector: selector,
    test: function(value) {
        return value.trim() ? undefined : 'Vui long nhập thông tin '
    }
  };

}

// Validator.isEmail = function(selector) {
//   return {
//     selector: selector,
//     test: function() {

//     }
//   };
// }

// Validator.isRequired = function(selector) {
//   return {
//     selector: selector,
//     test: function() {

//     }
//   };
// }
