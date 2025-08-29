// onclick
// onmouseover
// onmouseout
              let btn = document.querySelector("button");
              let head = document.querySelector("h1")

              btn.addEventListener("click",sadichalrhi)
              btn.addEventListener("mouseover", sadistart)
              btn.addEventListener("mouseout", sadiend)

              function sadistart(){
                // alert("Khana start!!")

                head.innerHTML = "khana start"

              }
              function sadiend(){
                head.innerHTML = "Khana end"
              }
              function sadichalrhi(){

                head.innerHTML = "khana chal rha hai 👍"

              }

