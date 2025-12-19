  const User = [{name : "manager",
            pass: "rahMA94&{}?",
  },
{ name : "secretary", pass : "rahMA94&{}?"
        }
]
        function login(){
            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value.trim();
            const message = document.getElementById("message");

            if(!username || !password){
                message.textContent = "Please Enter both username & password";
                setTimeout(() => {
                    message.textContent = "";
                   username.value = "";
                    password.value = "";
                }, 3000);
                return;
            };

                  const isValid = User.some(users => users.name === username && users.pass === password);
            if(isValid){
                 message.style.color = "green";
                message.textContent = "✅ Login Successfully!";
                setTimeout(() => {
                    window.location.href = "https://musasecretary94-hub.github.io/Rahma-/";
                   
                   
                }, 3000);
                
            }
            else{
                message.textContent = "❌ Wrong Username or Password";
                      
                message.style.color = "red";
                setTimeout(() => {
                    message.textContent = "";
                   username.value = "";
                    password.value = "";
                }, 3000);
            }
        }                   