
insert into task (name, description, points) values ('Vaske bad', 'Dusj, toalett, servant og gulv', 60),
('Vaske gangen', 'Husk å rydde unne sko og annet rot', 30),
 ('Rydde etter middag', 'Vaske stekepanne, sette inn i oppvaskmaskin, vaske av bordet, vaske komfyr og benkeplate', 45), 
 ('Støvsuge soverommene', 'Husk å støvsuge undre sengen', 20), 
 ('Støvsuge kjøkken/stue', 'Husk å støvsuge under sofa og bord', 30), 
 ('Skifte sengetøy', 'Legge det gamle i skittentøyey', 20), 
 ('Lage middag', 'Husk å rydde opp etter deg', 40), 
 ('Handle', 'Sjekk handlelisten', 60);




insert into user (username, lastname, firstname, isAdmin, password  ) values 
('Mamma', 'Nordmann', 'Kari', 1, '$2b$10$OaYrsjfSOxIlRl3l6brlTe4erojrTxjgsYSzUNF.uCa9Ny9XMmXoS'), 
('Pappa', 'Nordmann', 'Ola', 1, '$2b$10$OaYrsjfSOxIlRl3l6brlTe4erojrTxjgsYSzUNF.uCa9Ny9XMmXoS'),
('Sturla', 'Nordmann', 'Sturla', 0, '$2b$10$OaYrsjfSOxIlRl3l6brlTe4erojrTxjgsYSzUNF.uCa9Ny9XMmXoS'),
('Anna', 'Nordmann', 'Anna', '$2b$10$OaYrsjfSOxIlRl3l6brlTe4erojrTxjgsYSzUNF.uCa9Ny9XMmXoS');

insert into done (idTask, idUser, comment) values (1, 1, null), 
(2, 1, null), 
(3, 2, null), (4, 1, null), (5, 1, null), (6, 1, null), 
(7, 1, null), (8, 1, null), (1, 2, null), 
(2, 2, null), (3, 4, null), (4, 4, null);