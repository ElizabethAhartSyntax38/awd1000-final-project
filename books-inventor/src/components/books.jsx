import PropTypes from 'prop-types';
const BOOKs =(props) =>{
    return(
        <div className='card'>
            <img src={props.book.image} className='card-image-top mx-auto'/>
            <ul className='list-group list-flush'>
                <li className='list-group-item text-center'>{props.book.firstName}</li>
                <li className='list-group-item text-center'>{props.book.LastName}</li>
                <li className='list-group-item text-center'>{props.book.Year}</li>
                <li className='list-group-item text-center'>{props.book.email}</li>
                {/*add buttons for delete and edit*/}

            </ul>
        </div>
    )
}
 BOOKs.prototype = {
    student: PropTypes.shape({
        image: PropTypes.string.isRequired,
        firstName: PropTypes.string.isRequired,
        lastName: PropTypes.string.isRequired,
        email: PropTypes.string.isRequired,
        year: PropTypes.number.isRequired,
    }).isRequired,
};
export default BOOKs