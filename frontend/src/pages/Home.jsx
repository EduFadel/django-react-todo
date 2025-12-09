import { useState, useEffect } from "react"
import api from "../api"
import Note from "../components/Note"
import "../styles/Home.css"


function Home() {
    const [notes, setNotes] = useState([])
    const [content, setContent] = useState("")
    const [title, setTitle] = useState("")

    useEffect(() => {
        getNote()
    }, [])

    const getNote = () => {
        api
            .get("/api/notes/")
            .then((res) => res.data)
            .then((data) => { setNotes(data); console.log(data) })
            .catch((err) => alert(err));
    }

    const deleteNote = (id) => {
        api
            .delete(`/api/notes/delete/${id}/`)
            .then((res) => {
                if (res.status === 204) alert("Nota deletada com sucesso!");
                else alert("Erro ao deletar a nota.");
                getNote();
            }).catch((err) => alert(err))


    }

    const createNote = (e) => {
        e.preventDefault();
        api.post("/api/notes/", { content, title })
            .then((res) => {
                if (res.status === 201) alert("Nota criada com sucesso!");
                else alert("Erro ao criar a nota.");
                getNote();
            }).catch((err) => alert(err))

    }

    return <div>
        <div>
            <h2>Notas</h2>
            {notes.map((note) => <Note note={note} onDelete={deleteNote} key={note.id} />)}
        </div>
        <h2>Criar Nota</h2>
        <form onSubmit={createNote}>
            <label htmlFor="title">Title:</label>
            <br />
            <input
                type="text"
                id="title"
                name="title"
                value={title}
                required
                onChange={(e) => setTitle(e.target.value)}

            />
            <label htmlFor="content">Content:</label>
            <br />
            <textarea
                type="text"
                id="concent"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />
            <br />
            <input type="submit" value="Submit"></input>
        </form>
    </div>
}

export default Home;