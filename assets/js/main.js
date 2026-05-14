// #region /***** SCRIPTS *****/
// SCREEN ORIENTATION
const screenType = {
    horizontal: false,
    vertical: false,
    check() {
        if (screen.availWidth > screen.availHeight && innerWidth > innerHeight) {
            document.body.classList.add('horizontal');
            document.body.classList.remove('vertical');
            screenType.horizontal = true;
            screenType.vertical = false;
        } else {
            document.body.classList.add('vertical');
            document.body.classList.remove('horizontal');
            screenType.vertical = true;
            screenType.horizontal = false;
        }
    }
};
window.addEventListener('resize', screenType.check);

// INIT
window.onload = async () => (screenType.check());
// #endregion

// #region /***** DECLARATIONS *****/
const output = document.getElementById('output');
var isGenerated = false;
const enabled = {
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true
};
const charsets = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?"
};
var length = 20;
// #endregion

// #region /***** FUNCTIONS *****/
function toggleEnabled(e) {
    const target = e.target;
    if (enabled[target.id])
        target.classList.add('inactive');
    else
        target.classList.remove('inactive');
    enabled[target.id] = !enabled[target.id];
}
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
function checkEnabled() {
    let chars = '';
    for (const key of Object.keys(enabled)) {
        if (enabled[key]) chars += charsets[key];
    }
    return chars;
}
function generate(chars) {
    let password = '';
    chars = shuffle(chars.split(''));
    const charsLength = chars.length;
    for (let i = 0; i < length; i++) {
        password += chars[Math.floor(Math.random() * charsLength)];
    }
    return password;
}
// #endregion

// #region /***** EVENTS *****/
['uppercase', 'lowercase', 'numbers', 'symbols'].forEach(
    id => document.getElementById(id).addEventListener('click', toggleEnabled)
);

document.getElementById('length').addEventListener('input', (e) => {
    const value = e.target.value;
    length = isNaN(value) ? null : parseInt(value);
});
document.getElementById('generate').addEventListener('click', () => {
    if (!length || length < 1 || length > 256) {
        alert('Please enter a valid length between 1 and 256');
        return;
    }
    let chars = checkEnabled();
    if (!chars.length) {
        alert('Please enable at least one character type');
        return;
    }
    output.innerText = generate(chars);

    if (isGenerated) return;
    output.classList.remove('disabled');
    isGenerated = true;
});
output.addEventListener('click', (e) => {
    const text = e.target.innerText;
    if (!text.length) return;
    let res = true;

    try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.append(textarea);
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
    } catch (error) {
        res = error;
        try {
            navigator.clipboard.writeText(text);
            res = true;
        } catch (error) {
            res += `\n${error}`;
        }
    }

    if (res === true) alert(`Password copied to clipboard.`);
    else alert(`Error copying password to clipboard:\n${res}`);
});
// #endregion