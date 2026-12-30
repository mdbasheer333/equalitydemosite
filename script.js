document.getElementById('testidBtn').addEventListener('click', () => {
    document.getElementById('testidMsg').style.display = 'block';
});
document.getElementById('customTestidBtn').addEventListener('click', () => {
    document.getElementById('customTestidMsg').style.display = 'block';
});

// Simple JS to show clicks/interactions
document.getElementById('loginBtn').addEventListener('click', () => {
    document.getElementById('getByResult').textContent = 'Login button clicked!';
});
document.getElementById('cancelBtn').addEventListener('click', () => {
    document.getElementById('getByResult').textContent = 'Cancel button clicked!';
});
document.getElementById('helpLink').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('getByResult').textContent = 'Help link clicked!';
});
document.getElementById('sampleImg').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('getByResult').textContent = 'image clicked!';
});

function showName() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    alert(`Name: ${name}, Email: ${email}`);
    document.getElementById('nameResult').textContent = `Entered Name: ${name}, Email: ${email}`;
}

document.getElementById('btnClickMe').addEventListener('click', () => {
    document.getElementById('clickResult').textContent = 'Button "Click Me" clicked!';
});
document.getElementById('btnGreet').addEventListener('click', () => {
    const name = document.getElementById('name').value || 'Guest';
    document.getElementById('clickResult').textContent = `Hello, ${name}!`;
});

document.getElementById('statesDropdown').addEventListener('change', (e) => {
    document.getElementById('stateResult').textContent = 'Selected state: ' + e.target.options[e.target.selectedIndex].text;
});

function showSelectedFruits() {
    const selected = Array.from(document.getElementById('fruitsDropdown').selectedOptions).map(opt => opt.text);
    document.getElementById('fruitsResult').textContent = 'Selected fruits: ' + selected.join(', ');
}

function showAlert() {
    alert('This is an alert!');
    document.getElementById('alertResult').textContent = 'Alert was shown and OK clicked';
}

function showConfirm() {
    const res = confirm('Do you confirm?');
    document.getElementById('alertResult').textContent = res ? 'User clicked OK on Confirm' : 'User clicked Cancel on Confirm';
}

function showPrompt() {
    const name = prompt('Enter your name:');
    if (name) {
        document.getElementById('alertResult').textContent = 'User entered: ' + name;
    } else {
        document.getElementById('alertResult').textContent = 'User cancelled the prompt';
    }
}

function showTableData() {
    const rows = document.querySelectorAll('#productTable tbody tr');
    const data = [];
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        data.push({
            product: cells[0].textContent,
            price: cells[1].textContent,
            stock: cells[2].textContent
        });
    });
    console.log('Table Data:', data);
    alert('Table data printed in console!');
}

function highlightAllFruits() {
    const fruits = document.querySelectorAll('#fruitList .fruit');
    fruits.forEach(fruit => fruit.classList.add('highlight'));
    document.getElementById('locatorAllResult').textContent = `Highlighted ${fruits.length} fruits. Check the list above!`;
}

function showTextDemo() {
    const fruits = document.querySelectorAll('#fruitTextList .fruit');

    let results = '';

    // single element examples (first element)
    const first = fruits[0];
    results += `<b>textContent:</b> ${first.textContent}<br>`; // raw text including hidden
    results += `<b>innerText:</b> ${first.innerText}<br>`;     // visible text
    results += `<b>innerHTML:</b> ${first.innerHTML}<br><br>`; // html inside element

    // all elements examples
    const allTextContents = Array.from(fruits).map(el => el.textContent);
    const allInnerTexts = Array.from(fruits).map(el => el.innerText);

    results += `<b>allTextContents:</b> [${allTextContents.join(', ')}]<br>`;
    results += `<b>allInnerTexts:</b> [${allInnerTexts.join(', ')}]<br>`;

    document.getElementById('textDemoResult').innerHTML = results;
}

// Filter example: highlight all green buttons
const colorButtons = document.querySelectorAll('.colorBtn');
colorButtons.forEach(btn => btn.addEventListener('click', (e) => {
    document.getElementById('advancedLocatorResult').textContent = `Clicked color: ${e.target.dataset.color}`;
}));

// Optional: Pre-highlight the 2nd button (nth)
colorButtons[1].style.border = '2px solid #0070f3';

const andOrSection = document.getElementById('and-or-locators');
const clickResult = document.getElementById('andOrLocatorResult');
const loginToAppAction = document.querySelector('#checkoutOrExample button');
let lastClickedTarget;

const randomNumbers = new Uint32Array(1);
window.crypto.getRandomValues(randomNumbers);
const randomValue = (randomNumbers[0] % 10) + 1;
loginToAppAction.textContent = randomValue < 5 ? 'Login To App' : 'Sign In To App';
document.querySelector('#checkoutOrExample .random-login-value').textContent =
    `Random value: ${randomValue} (${randomValue < 5 ? 'less than 5' : '5 or greater'})`;

andOrSection.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest('button');
    if (!button) return;

    let clickedTarget = button;
    let message;

    if (button.closest('#checkoutAndExample')) {
        message = button.dataset.testid === 'checkout-submit'
            ? 'AND: clicked "Place order" (the button with the checkout-submit test ID).'
            : 'AND: clicked "Place order" (the button without the checkout-submit test ID).';
    } else if (button.closest('#checkoutOrExample')) {
        message = `OR: clicked "${loginToAppAction.textContent}".`;
    } else {
        const product = button.closest('#productFilterExample article');
        if (!product) return;

        clickedTarget = product;
        const productName = product.querySelector('h5').textContent.trim();
        message = `FILTER: clicked "Add to cart" for "${productName}".`;
    }

    lastClickedTarget?.classList.remove('last-clicked');
    clickedTarget.classList.add('last-clicked');
    lastClickedTarget = clickedTarget;
    clickResult.textContent = message;
});

const buttons = document.querySelectorAll('.sameBtn');
buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.getElementById('sameBtnResult').textContent = e.target.dataset.message;
    });
});

// Event listeners for checkboxes
const checkboxes = document.querySelectorAll('input[type="checkbox"]');
checkboxes.forEach(cb => {
    cb.addEventListener('change', (e) => {
        document.getElementById('checkboxRadioResult').textContent =
            `Checkbox ${e.target.id} is now ${e.target.checked ? 'checked' : 'unchecked'}`;
    });
});

// Event listeners for radio buttons
const radios = document.querySelectorAll('input[type="radio"]');
radios.forEach(rb => {
    rb.addEventListener('change', (e) => {
        document.getElementById('checkboxRadioResult').textContent =
            `Radio button ${e.target.id} is now selected`;
    });
});

// Double Click
document.getElementById('dblClickBtn').addEventListener('dblclick', () => {
    document.getElementById('dblClickResult').textContent = 'Button double-clicked!';
});

// Drag and Drop
const dragItem = document.getElementById('dragItem');
const dropTarget = document.getElementById('dropTarget');

dragItem.addEventListener('dragstart', (e) => { e.dataTransfer.setData('text/plain', 'dragged'); });
dropTarget.addEventListener('dragover', (e) => e.preventDefault());
dropTarget.addEventListener('drop', (e) => {
    e.preventDefault();
    dropTarget.textContent = 'Dropped!';
    document.getElementById('dragResult').textContent = 'Drag & Drop performed!';
});

// Hover
const hoverBox = document.getElementById('hoverBox');
hoverBox.addEventListener('mouseenter', () => { document.getElementById('hoverResult').textContent = 'Hovered over box!'; });

// Date field
document.getElementById('dateField').addEventListener('change', (e) => {
    document.getElementById('dateResult').textContent = 'Selected date: ' + e.target.value;
});

// Menu & Submenu
document.querySelectorAll('#menu li').forEach(menu => {
    menu.addEventListener('mouseenter', () => {
        const submenu = menu.querySelector('.submenu');
        if (submenu) submenu.style.display = 'block';
    });
    menu.addEventListener('mouseleave', () => {
        const submenu = menu.querySelector('.submenu');
        if (submenu) submenu.style.display = 'none';
    });
    menu.querySelectorAll('.submenu li').forEach(sub => {
        sub.addEventListener('click', (e) => {
            e.stopPropagation();
            document.getElementById('menuResult').textContent = 'Clicked: ' + sub.textContent;
        });
    });
});

// Shadow DOM
const shadowHost = document.getElementById('shadowHost');
const shadowRoot = shadowHost.attachShadow({ mode: 'open' });
const shadowBtn = document.createElement('button');
shadowBtn.textContent = 'Shadow Button';
shadowBtn.addEventListener('click', () => { document.getElementById('shadowResult').textContent = 'Shadow button clicked!'; });
shadowRoot.appendChild(shadowBtn);

// File Upload
document.getElementById('uploadFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        document.getElementById('uploadResult').textContent = `Selected file: ${file.name} (${file.type}, ${file.size} bytes)`;
    } else {
        document.getElementById('uploadResult').textContent = 'No file selected';
    }
});

// File Download
document.getElementById('downloadLink').addEventListener('click', (event) => {
    event.preventDefault();
    const downloadResult = document.getElementById('downloadResult');
    const fileContent = 'this is dummy file\nfor downloading purpose\nuse playwright to download this';
    const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = 'myInfo.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(downloadUrl), 0);
    downloadResult.textContent = 'Download initiated!';
});

const box = document.getElementById('rightClickBox');
box.addEventListener('contextmenu', (e) => {
    e.preventDefault(); // prevent default browser menu
    document.getElementById('rightClickResult').textContent = 'Right-click detected!';
});

const modal = document.getElementById('myModal');
const openBtn = document.getElementById('openModalBtn');
const closeBtn = document.getElementById('closeModalBtn');
const result = document.getElementById('modalResult');

openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    result.textContent = 'Modal opened';
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    result.textContent = 'Modal closed';
});

document.getElementById('showMessageBtn').addEventListener('click', () => {
    setTimeout(() => {
        const msg = document.createElement('div');
        msg.id = 'clickMessage';
        msg.style.marginTop = '10px';
        msg.style.padding = '10px';
        msg.style.background = '#d0f0fd';
        msg.style.border = '1px solid #0070f3';
        msg.style.borderRadius = '4px';
        msg.style.color = '#0070f3';
        msg.style.fontWeight = 'bold';
        msg.innerText = 'This message appeared 35 seconds after click and will disappear after 20 seconds!';

        document.getElementById('messageContainer').appendChild(msg);

        // remove after 10s
        setTimeout(() => {
            msg.remove();
        }, 20000);
    }, 35000);
});

function deleteRow(btn) {
    const row = btn.closest("tr");
    row.remove();
}

document.getElementById('fetchApiDataBtn').addEventListener('click', async () => {
    const button = document.getElementById('fetchApiDataBtn');
    const status = document.getElementById('apiStatus');
    const tableBody = document.getElementById('apiUsersTableBody');

    button.disabled = true;
    status.textContent = 'Loading users...';
    tableBody.replaceChildren();

    try {
        const response = await fetch('https://reqres.in/api/users');
        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const result = await response.json();
        if (!Array.isArray(result.data)) {
            throw new Error('API returned an unexpected response');
        }

        result.data.forEach((user) => {
            const row = document.createElement('tr');

            const idCell = document.createElement('td');
            idCell.textContent = user.id;

            const avatarCell = document.createElement('td');
            const avatar = document.createElement('img');
            avatar.src = user.avatar;
            avatar.alt = `${user.first_name} ${user.last_name}`;
            avatar.width = 64;
            avatar.height = 64;
            avatar.loading = 'lazy';
            avatarCell.appendChild(avatar);

            const firstNameCell = document.createElement('td');
            firstNameCell.textContent = user.first_name;

            const lastNameCell = document.createElement('td');
            lastNameCell.textContent = user.last_name;

            const emailCell = document.createElement('td');
            emailCell.textContent = user.email;

            row.append(idCell, avatarCell, firstNameCell, lastNameCell, emailCell);
            tableBody.appendChild(row);
        });

        status.textContent = `Loaded ${result.data.length} users successfully.`;
    } catch (error) {
        status.textContent = `Unable to fetch users: ${error.message}`;
    } finally {
        button.disabled = false;
    }
});

document.getElementById('fetchDelayedApiDataBtn').addEventListener('click', async () => {
    const button = document.getElementById('fetchDelayedApiDataBtn');
    const status = document.getElementById('delayedApiStatus');
    const tableBody = document.getElementById('delayedApiUsersTableBody');

    button.disabled = true;
    status.textContent = 'Request sent. Waiting approximately 20 seconds for the response...';
    tableBody.replaceChildren();

    try {
        const response = await fetch('https://reqres.in/api/users?delay=20');
        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const result = await response.json();
        if (!Array.isArray(result.data)) {
            throw new Error('API returned an unexpected response');
        }

        result.data.forEach((user) => {
            const row = document.createElement('tr');

            const idCell = document.createElement('td');
            idCell.textContent = user.id;

            const avatarCell = document.createElement('td');
            const avatar = document.createElement('img');
            avatar.src = user.avatar;
            avatar.alt = `${user.first_name} ${user.last_name}`;
            avatar.width = 64;
            avatar.height = 64;
            avatar.loading = 'lazy';
            avatarCell.appendChild(avatar);

            const firstNameCell = document.createElement('td');
            firstNameCell.textContent = user.first_name;

            const lastNameCell = document.createElement('td');
            lastNameCell.textContent = user.last_name;

            const emailCell = document.createElement('td');
            emailCell.textContent = user.email;

            row.append(idCell, avatarCell, firstNameCell, lastNameCell, emailCell);
            tableBody.appendChild(row);
        });

        status.textContent = `Delayed response received. Loaded ${result.data.length} users.`;
    } catch (error) {
        status.textContent = `Unable to fetch delayed users: ${error.message}`;
    } finally {
        button.disabled = false;
    }
});
