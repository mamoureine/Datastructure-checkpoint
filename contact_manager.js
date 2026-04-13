class Contact {
    constructor(name, phone) {
        this.name = name;
        this.phone = phone;
    }

    toString() {
        return `${this.name} - ${this.phone}`;
    }
}

class Node {
    constructor(contact, prev = null, next = null) {
        this.contact = contact;
        this.prev = prev;
        this.next = next;
    }
}

class ContactManager {
    constructor() {
        this.head = null;
        this.tail = null;
        this.hashTable = {}; // name -> contact
    }

    addContact(name, phone) {
        const contact = new Contact(name, phone);
        const node = new Node(contact);
        if (this.tail) {
            this.tail.next = node;
            node.prev = this.tail;
            this.tail = node;
        } else {
            this.head = node;
            this.tail = node;
        }
        this.hashTable[name] = contact;
        console.log("Contact added.");
    }

    searchByKeyword(keyword) {
        let current = this.head;
        let found = false;
        while (current) {
            if (current.contact.name.toLowerCase().includes(keyword.toLowerCase())) {
                console.log(`Match found: ${current.contact}`);
                found = true;
            }
            current = current.next;
        }
        if (!found) {
            console.log("No matches found.");
        }
    }

    searchByName(name) {
        const contact = this.hashTable[name];
        if (contact) {
            console.log(`Contact found: ${contact}`);
        } else {
            console.log("Contact not found.");
        }
    }

    displayForward() {
        let current = this.head;
        if (!current) {
            console.log("No contacts.");
            return;
        }
        while (current) {
            console.log(current.contact.toString());
            current = current.next;
        }
    }

    displayBackward() {
        let current = this.tail;
        if (!current) {
            console.log("No contacts.");
            return;
        }
        while (current) {
            console.log(current.contact.toString());
            current = current.prev;
        }
    }
}

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askQuestion(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

async function main() {
    const manager = new ContactManager();
    while (true) {
        console.log("\n1. Add Contact");
        console.log("2. Search by Keyword");
        console.log("3. Search by Exact Name");
        console.log("4. View All (Forward)");
        console.log("5. View All (Backward)");
        console.log("6. Exit");
        const option = parseInt(await askQuestion("Enter option: "));
        if (option === 1) {
            const name = await askQuestion("Name: ");
            const phone = await askQuestion("Phone: ");
            manager.addContact(name, phone);
        } else if (option === 2) {
            const keyword = await askQuestion("Search keyword: ");
            manager.searchByKeyword(keyword);
        } else if (option === 3) {
            const name = await askQuestion("Name: ");
            manager.searchByName(name);
        } else if (option === 4) {
            manager.displayForward();
        } else if (option === 5) {
            manager.displayBackward();
        } else if (option === 6) {
            break;
        } else {
            console.log("Invalid option.");
        }
    }
    rl.close();
}

main();