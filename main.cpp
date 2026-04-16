#include <iostream>
#include <fstream>
#include <vector>
#include <string>
using namespace std;

struct Item {
    string name, studentNum, item, place;
};

// READ FILE
vector<Item> readFile(string file) {
    vector<Item> list;
    ifstream f(file);
    Item x;

    while (getline(f, x.name) &&
           getline(f, x.studentNum) &&
           getline(f, x.item) &&
           getline(f, x.place)) {
        list.push_back(x);
    }
    return list;
}

// WRITE FILE
void writeFile(string file, vector<Item> list) {
    ofstream f(file);
    for (auto &i : list) {
        f << i.name << endl
          << i.studentNum << endl
          << i.item << endl
          << i.place << endl;
    }
}

// ADD ITEM
void add(string file) {
    vector<Item> list = readFile(file);

    Item x;
    cout << "Name: "; getline(cin, x.name);
    cout << "Student Number: "; getline(cin, x.studentNum);
    cout << "Item: "; getline(cin, x.item);
    cout << "Place: "; getline(cin, x.place);

    list.push_back(x);
    writeFile(file, list);

    cout << "✅ Saved successfully!\n";
}

// VIEW ITEMS
void view(string file) {
    vector<Item> list = readFile(file);

    if (list.empty()) {
        cout << "No records found.\n";
        return;
    }

    cout << "\n--- LIST ---\n";
    for (auto &i : list) {
        cout << i.name << " | "
             << i.studentNum << " | "
             << i.item << " | "
             << i.place << endl;
    }
}

// MAIN MENU
int main() {
    int c;

    while (true) {
        cout << "\n===== LOST AND FOUND SYSTEM =====\n";
        cout << "1. Add Lost Item\n";
        cout << "2. Add Found Item\n";
        cout << "3. View Lost Items\n";
        cout << "4. View Found Items\n";
        cout << "5. Exit\n";
        cout << "Choice: ";

        cin >> c;
        cin.ignore();

        if (c == 1) add("lost.txt");
        else if (c == 2) add("found.txt");
        else if (c == 3) view("lost.txt");
        else if (c == 4) view("found.txt");
        else if (c == 5) {
            cout << "Exiting...\n";
            break;
        } else {
            cout << "Invalid choice!\n";
        }
    }

    return 0;
}