const setUser = (key: string, value: unknown) => {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch(error) {
        console.log(error);
    }
}

const getUser = (key: string) => {
    try {
        const user = window.localStorage.getItem(key);
        return user? JSON.parse(user) : undefined;
    } catch(error) {
        console.log(error);
    }
}

export {
    setUser, getUser
};