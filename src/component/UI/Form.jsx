import {useState} from 'react';

export default function Form(){

    //usestate hook to manage the state of the input field
    const [name, setName] = useState('');

    
    //event handler for form submission
    function handleSubmit(e) {
        e.preventDefault();
        console.log(name);
    }

    return (
        <form method='POST' onSubmit={handleSubmit}>
            <input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter daw"
            />

            <button type="submit">Submit</button>
        </form>
    )
}