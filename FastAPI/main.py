from fastapi import FastAPI, HTTPException
from pydantic import BaseModel;

app = FastAPI()

items =[]

class Item(BaseModel): #BaseModel is a class from the pydantic library that allows us to define data models with type annotations and validation. By inheriting from BaseModel, we can create a data model for our items that will be used in our API endpoints.
    text: str
    isdone: bool = False

@app.get("/")
async def root():
    return {"message": "Hello World"}



@app.post("/items")
def create_item (item: Item):
    items.append(item)
    return items

@app.get("/items", response_model=list[Item]) #response moel decalres the model of the response, in this case a list of Item objects
def list_item (limit: int = 10):
    return items[0:limit]

@app.get("/items/{item_id}", response_model=Item) #response model declares the model of the response, in this case an Item object
def get_item(item_id: int) -> Item: #return Item class object
    if item_id < len(items):
        return items[item_id]
    else:
        raise HTTPException(status_code=404, detail=f"Item {item_id} not found")