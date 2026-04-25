'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function UsersTable() {
  const { users, updateUserRole } = useStore()

  return (
    <div className="rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead>Member</TableHead>
            <TableHead className="hidden md:table-cell">Email Address</TableHead>
            <TableHead>Access Level</TableHead>
            <TableHead className="hidden sm:table-cell">Last Seen</TableHead>
            <TableHead className="hidden lg:table-cell">Joined</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>
                      {user.name.split(' ').map((n) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground md:hidden">{user.email}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell text-muted-foreground">
                {user.email}
              </TableCell>
              <TableCell>
                <Select
                  value={user.role}
                  onValueChange={(value: 'admin' | 'user') =>
                    updateUserRole(user.id, value)
                  }
                >
                  <SelectTrigger className="w-[110px]">
                    <SelectValue>
                      <Badge
                        variant="secondary"
                        className={cn(
                          'capitalize',
                          user.role === 'admin'
                            ? 'bg-primary/10 text-primary'
                            : 'bg-muted text-muted-foreground'
                        )}
                      >
                        {user.role}
                      </Badge>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">
                      <Badge
                        variant="secondary"
                        className="bg-primary/10 text-primary"
                      >
                        Admin
                      </Badge>
                    </SelectItem>
                    <SelectItem value="user">
                      <Badge
                        variant="secondary"
                        className="bg-muted text-muted-foreground"
                      >
                        Member
                      </Badge>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell className="hidden sm:table-cell text-muted-foreground">
                {new Date(user.lastLogin).toLocaleDateString()}
              </TableCell>
              <TableCell className="hidden lg:table-cell text-muted-foreground">
                {new Date(user.createdAt).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}