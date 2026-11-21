import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Header } from './header/header';
import { TaskList } from './task-list/task-list';
import { Catalogue } from './catalogue/catalogue';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, About, Header, TaskList, Catalogue],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Angular_project');
}
