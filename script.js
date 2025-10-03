 let color = document.getElementById('color');
    let createBtn = document.getElementById('createBtn');
    let list = document.getElementById('list');

    // ✅ create new note
    createBtn.onclick = () =>{
        let newNote = document.createElement('div');
        newNote.classList.add('note');
        newNote.style.borderTopColor = color.value;
        newNote.style.left = "100px";
        newNote.style.top = "100px";
        newNote.innerHTML = `
          <span class="close">&times;</span>
          <textarea placeholder="Write Content ...." rows="10" cols="30"></textarea>
        `;
        list.appendChild(newNote);
    };

    //  close note
    document.addEventListener('click', (event) =>{
        if(event.target.classList.contains('close')){
            event.target.parentNode.remove();
        }
    });

    //  drag & swap system
    let cursor = {x:null, y:null};
    let note = {dos:null, x:null, y:null};

    document.addEventListener('mousedown', (event) => {
        // agar textarea par click hua to drag na ho
        if (event.target.tagName === "TEXTAREA") return;

        let targetNote = event.target.closest('.note');
        if (targetNote) {
            cursor = { x: event.clientX, y: event.clientY };
            note = { 
                dos: targetNote,
                x: targetNote.offsetLeft,
                y: targetNote.offsetTop
            };
        }
    });

    document.addEventListener('mousemove',(event)=>{
        if(note.dos == null) return;
        let currentCursor = {x: event.clientX, y: event.clientY};
        let distance ={x: currentCursor.x -cursor.x, y: currentCursor.y - cursor.y};
        note.dos.style.left = (note.x + distance.x) + 'px';
        note.dos.style.top = (note.y + distance.y) + 'px';
    });

    document.addEventListener('mouseup', () => {
        if(note.dos == null) return;

        //  overlap check for swap
        let notes = document.querySelectorAll('.note');
        notes.forEach(n => {
            if (n !== note.dos) {
                let rect1 = note.dos.getBoundingClientRect();
                let rect2 = n.getBoundingClientRect();

                if (
                    rect1.left < rect2.right &&
                    rect1.right > rect2.left &&
                    rect1.top < rect2.bottom &&
                    rect1.bottom > rect2.top
                ) {
                    // swap positions
                    let tempLeft = note.dos.style.left;
                    let tempTop = note.dos.style.top;

                    note.dos.style.left = n.style.left;
                    note.dos.style.top = n.style.top;

                    n.style.left = tempLeft;
                    n.style.top = tempTop;
                }
            }
        });

        note.dos = null;
    });