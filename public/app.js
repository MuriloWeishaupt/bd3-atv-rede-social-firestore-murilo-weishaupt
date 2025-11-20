const firebaseConfig = {
  apiKey: "AIzaSyCQZIszg0cxAptl5sGRSHB8LtfY-L1rAK4",
  authDomain: "app-libri-murilo.firebaseapp.com",
  projectId: "app-libri-murilo",
  storageBucket: "app-libri-murilo.appspot.com",
  messagingSenderId: "70416750297",
  appId: "1:70416750297:web:5c2ceda40f56b6d6be10c8"
}

firebase.initializeApp(firebaseConfig)
const db = firebase.firestore()
const socket = io()

const btn = document.getElementById('btn_post')
const modal = document.getElementById("myModal")
const span = document.getElementsByClassName("close")[0]
const form = document.querySelector('#frm_post')
const postList = document.getElementById("post-list")

db.collection("posts")
    .get()
    .then(snapshot => {
        console.log(snapshot.docs)
        snapshot.forEach(doc => {
            console.log(doc.data())
            renderPost(doc.data())
        })
})

btn.onclick = () => modal.style.display = "block"
span.onclick = () => modal.style.display = "none"
window.onclick = e => e.target == modal ? modal.style.display = "none" : null

function renderPost(data) {
    let div = document.createElement("div")
    div.classList.add("post_container")

    div.innerHTML = `
        <strong>${data.titulo}</strong>
        <p class="post_message">${data.mensagem}</p>
        <span class="post_time">${data.data}</span>
    `
    postList.prepend(div)
}

socket.on("previousMessage", msgs => msgs.forEach(renderPost))
socket.on("receivedMessage", data => renderPost(data))

form.onsubmit = async e => {
    e.preventDefault()

    const titulo = form.txt_titulo.value
    const mensagem = form.txt_post.value
    const now = new Date()

    const data = now.toLocaleDateString() + " " + now.toLocaleTimeString()

    const post = { titulo, mensagem, data }

    await db.collection("posts").add(post)
    socket.emit("sendMessage", post)

    form.reset()
    modal.style.display = "none"
}
