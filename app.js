document.addEventListener('DOMContentLoaded', function () {

    const list = document.querySelector('#movie-list ul');
    const forms = document.forms;

    // Delete Movie
    list.addEventListener('click', (e) => {

        if (e.target.className == 'delete') {

            const li = e.target.parentElement;
            li.parentNode.removeChild(li);

        }

    });

    // Add Movie
    const addForm = forms['add-movie'];

    addForm.addEventListener('submit', function (e) {

        e.preventDefault();

        const value = addForm.querySelector('input[type="text"]').value;

        const li = document.createElement('li');
        const movieName = document.createElement('span');
        const deleteBtn = document.createElement('span');

        movieName.textContent = value;
        deleteBtn.textContent = 'Delete';

        movieName.classList.add('name');
        deleteBtn.classList.add('delete');

        li.appendChild(movieName);
        li.appendChild(deleteBtn);

        list.appendChild(li);

        addForm.querySelector('input[type="text"]').value = '';

    });

});