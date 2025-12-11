import React, { useState } from "react";

function NewTodoForm(props) {

    const [description, setDescription] = useState('')
    const [assigned, setAssigned] = useState('')

    // const descriptionChange = (event) => {
    //     console.log(event.target.value)
    //     setDescription(description => [...description, event.target.value])
    // }

    // const AssignedChange = (event) => {
    //     console.log(event.target.value)
    //     setAssigned(assigned => [...assigned, event.target.value])
    // }

    const submitForm = () => {
        if (description !== '' && assigned !== '') {
            props.addTodo(description, assigned)
            setAssigned('')
            setDescription('')
        }

    }

    return (
        <div className="mt-5">
            <form>
                <div className="mb-3">
                    <label className="form-label">Assigned</label>
                    <input type="text" className="form-control" required
                        // onChange={AssignedChange}
                        onChange={e => setAssigned(e.target.value)}
                        value={assigned}></input>
                </div>
                <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" row={3} required
                        // onChange={descriptionChange}
                        onChange={e => setDescription(e.target.value)}
                        value={description}></textarea>
                </div>
                <button type="button" className="btn btn-primary" onClick={submitForm}>
                    Add New Todo
                </button>
            </form>

        </div>
    )

}

export default NewTodoForm
