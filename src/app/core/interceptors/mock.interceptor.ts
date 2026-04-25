import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, delay } from 'rxjs';

export const mockInterceptor: HttpInterceptorFn = (req, next) => {
  const url = req.url;
  const method = req.method;

  // Simulate network delay
  const MOCK_DELAY = 800;

  if (url === '/api/login' && method === 'POST') {
    const body = req.body as any;
    // Mock user response
    return of(new HttpResponse({
      status: 200,
      body: {
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        user: {
          id: '842341c3-ff91-421b-9a12-f5c11af6d54a',
          name: body.email === 'soporte@empresa.com' ? 'Técnico Soporte' : 'Cliente Nuevo',
          email: body.email,
          createdAt: '2026-04-25T21:28:59.308Z',
          updatedAt: '2026-04-25T21:28:59.308Z',
          profile: {
            id: '14123a62-4845-439f-b67e-acd48478b224',
            name: body.email === 'soporte@empresa.com' ? 'SOPORTE' : 'CLIENTE',
            createdAt: '2026-04-25T20:52:45.722Z',
            updatedAt: '2026-04-25T20:52:45.722Z'
          }
        }
      }
    })).pipe(delay(MOCK_DELAY));
  }

  if (url === '/api/register' && method === 'POST') {
    const body = req.body as any;
    return of(new HttpResponse({
      status: 201,
      body: {
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        user: {
          id: '842341c3-ff91-421b-9a12-f5c11af6d54a',
          name: body.name,
          email: body.email,
          createdAt: '2026-04-25T21:28:59.308Z',
          updatedAt: '2026-04-25T21:28:59.308Z',
          profile: {
            id: '14123a62-4845-439f-b67e-acd48478b224',
            name: 'CLIENTE'
          }
        }
      }
    })).pipe(delay(MOCK_DELAY));
  }

  if (url === '/api/tickets' && method === 'GET') {
    return of(new HttpResponse({
      status: 200,
      body: [
        {
          id: 'b3e9b01f-9c7c-4a3d-8f1e-4589abcdef12',
          title: 'Problema con la conexión de red',
          description: 'Desde esta mañana no puedo acceder a la intranet. El navegador muestra error de conexión rechazada y estoy usando la VPN corporativa.',
          status: 'IN_PROGRESS',
          priority: 'HIGH',
          createdAt: '2026-04-25T22:15:10.000Z',
          updatedAt: '2026-04-25T22:30:05.000Z',
          user: {
            id: '842341c3-ff91-421b-9a12-f5c11af6d54a',
            name: 'Cliente Nuevo',
            email: 'cliente@empresa.com'
          },
          assignedTo: {
            id: '3cf7adda-e5b7-4cad-b3c3-7fd58edeadc8',
            name: 'Técnico Soporte',
            email: 'soporte@empresa.com'
          }
        },
        {
          id: 'a1f8c02e-8b6b-3b2c-7e0d-3478bcdef56',
          title: 'Mouse dañado',
          description: 'El click izquierdo del mouse no funciona correctamente.',
          status: 'OPEN',
          priority: 'LOW',
          createdAt: '2026-04-25T18:10:00.000Z',
          updatedAt: '2026-04-25T18:10:00.000Z',
          user: {
            id: '842341c3-ff91-421b-9a12-f5c11af6d54a',
            name: 'Otro Cliente',
            email: 'otro@empresa.com'
          }
        }
      ]
    })).pipe(delay(MOCK_DELAY));
  }

  if (url === '/api/tickets' && method === 'POST') {
    const body = req.body as any;
    return of(new HttpResponse({
      status: 201,
      body: {
        id: Math.random().toString(36).substring(7),
        title: body.title,
        description: body.description,
        priority: body.priority || 'LOW',
        status: 'OPEN',
        user: { id: '842341c3-ff91-421b-9a12-f5c11af6d54a' },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    })).pipe(delay(MOCK_DELAY));
  }

  if (url.startsWith('/api/tickets/') && method === 'PATCH') {
    const body = req.body as any;
    const id = url.split('/').pop();
    return of(new HttpResponse({
      status: 200,
      body: {
        id: id,
        title: 'Ticket Actualizado',
        description: 'Mock de descripción.',
        status: body.status,
        priority: 'HIGH',
        createdAt: '2026-04-25T22:15:10.000Z',
        updatedAt: new Date().toISOString(),
        user: {
          id: '842341c3-ff91-421b-9a12-f5c11af6d54a',
          name: 'Cliente Nuevo',
          email: 'cliente1@empresa.com'
        },
        assignedTo: {
          id: '3cf7adda-e5b7-4cad-b3c3-7fd58edeadc8',
          name: 'Técnico Soporte 1',
          email: 'soporte1@empresa.com'
        }
      }
    })).pipe(delay(MOCK_DELAY));
  }

  return next(req);
};
