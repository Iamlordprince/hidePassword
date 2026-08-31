const empty = document.querySelector('.empty');
const btn = document.querySelector('.btn');
btn.addEventListener('click', () => {
    if(empty.type === 'password'){
        empty.type = 'text';
        btn.textContent = 'Hide';
    }else{
        empty.type = 'password';
        btn.textContent = 'Show';
    };
})