let mutableRole = "admin"; // typ - string, wywnioskował przez fakt, ze nasza zmienna moze byc ponownie przypiswana do innej wartosci przez co musi miec odgornie zinterpretowana zmienna
const fixedRole = "admin"; // typ - "admin". Został przypisany typ literałowy ze względu na to ze jest to CONST i nie przypiszemy jej innej wartosci
const userProfile = { role: "admin" }; // typ - string (role) tutaj okresla dlatego ze nie mamy okreslonego typu obiektu a zmienna role mogłaby mieć zmienioną wartość więc kompilator musi miec okreslony typ
