 // go to your terminal and navigate to you project directory...
  cd app1-task-manager
 
 // for only one file like the backend or frontend goto that directory 
  cd app1-task-manager/backend
  docker build -t name ./frontend
 // then 
  docker run -p 8080:80 name

 // you run the following cmd if it has both front and backend...
docker-compose up --build