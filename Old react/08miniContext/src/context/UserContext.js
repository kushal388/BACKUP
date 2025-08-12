import React from "react";


// UserContex will provide a provider (provide a vairable) 

const UserContext  =React.createContext()

export default UserContext;



/*
 will wrap it inside which needs to be called
    <UserContext>
            <Login/>
            <Card >
                <data/>
            </Card>
    </UserContext>

*/