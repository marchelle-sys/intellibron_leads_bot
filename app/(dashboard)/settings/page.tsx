"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { useAuth } from "@/lib/auth-context"
import { User, Bell, Shield, Database, Save, RefreshCw } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [notifications, setNotifications] = useState(true)
  const [emailAlerts, setEmailAlerts] = useState(false)

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your preferences have been updated successfully.",
    })
  }

  const handleResetData = () => {
    localStorage.removeItem("intellibron-leads")
    toast({
      title: "Data reset",
      description: "All leads data has been reset to default.",
    })
    window.location.reload()
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Kelola pengaturan akun dan preferensi
        </p>
      </div>

      <div className="grid gap-6">
        {/* Profile Settings */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <User className="h-5 w-5" />
              Profil
            </CardTitle>
            <CardDescription>
              Informasi akun Anda
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nama</Label>
                <Input
                  id="name"
                  defaultValue={user?.name}
                  className="bg-input border-border"
                  disabled
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue={user?.email}
                  className="bg-input border-border"
                  disabled
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              * Untuk mengubah informasi profil, hubungi administrator.
            </p>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Bell className="h-5 w-5" />
              Notifikasi
            </CardTitle>
            <CardDescription>
              Pengaturan notifikasi dan alert
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Push Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Terima notifikasi untuk lead baru yang relevan
                </p>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>
            <Separator className="bg-border" />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Kirim ringkasan leads harian via email
                </p>
              </div>
              <Switch
                checked={emailAlerts}
                onCheckedChange={setEmailAlerts}
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Shield className="h-5 w-5" />
              Keamanan
            </CardTitle>
            <CardDescription>
              Pengaturan keamanan akun
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">Password Saat Ini</Label>
              <Input
                id="current-password"
                type="password"
                placeholder="••••••••"
                className="bg-input border-border max-w-md"
                disabled
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">Password Baru</Label>
              <Input
                id="new-password"
                type="password"
                placeholder="••••••••"
                className="bg-input border-border max-w-md"
                disabled
              />
            </div>
            <p className="text-sm text-muted-foreground">
              * Fitur ganti password akan tersedia di update selanjutnya.
            </p>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Database className="h-5 w-5" />
              Data Management
            </CardTitle>
            <CardDescription>
              Kelola data lokal
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 border border-border">
              <div className="space-y-0.5">
                <p className="font-medium text-card-foreground">Reset Data</p>
                <p className="text-sm text-muted-foreground">
                  Reset semua data leads ke kondisi awal (mock data)
                </p>
              </div>
              <Button variant="destructive" onClick={handleResetData}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              * Data disimpan di localStorage browser. Menghapus cache browser akan menghapus data.
            </p>
          </CardContent>
        </Card>

        {/* Future Feature */}
        <Card className="bg-card border-border border-dashed">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-muted-foreground">
              🚀 Coming Soon
            </CardTitle>
            <CardDescription>
              Fitur yang akan datang
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Pengaturan Prompt OpenAI langsung dari dashboard</li>
              <li>• Integrasi dengan Make.com</li>
              <li>• Export data ke Excel/CSV</li>
              <li>• Multi-user management</li>
              <li>• Webhook untuk integrasi external</li>
            </ul>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Simpan Pengaturan
          </Button>
        </div>
      </div>
    </div>
  )
}
