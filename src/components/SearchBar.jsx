import {useState} from 'react';
import {Form, InputGroup, Button} from 'react-bootstrap';

// komponnen SearchBar:  input + button
 export default function SearchBar ({onSearch}) {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(query);
    };
    
    return (
        <form onSubmit={handleSubmit} className='mb-4'>
            <InputGroup>
                <Form.Control
                    type="text"
                    placeholder="Search..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <Button type="submit" variant="primary">
                    Search
                </Button>
            </InputGroup>
        </form> 
    )
 }