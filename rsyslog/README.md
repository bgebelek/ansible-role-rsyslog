Role Name
=========

This role can be used to create and manage custom [Rsyslog Log or Message pipelines](https://docs.rsyslog.com/doc//concepts/log_pipeline/index.html). 

Requirements
------------

Rsyslog must be present on the managed nodes to which the tasks in this role will be executed against. Most Linux distributions have this software installed by default.

Role Variables
--------------

`defaults/main.yml`

|Variable|Description|
|---|---|
|`rsyslog_target_config_path`|Configurations created and managed by this role are located in the directory `/etc/rsyslog.d/` to [avoid interacting with the distribution's default configuration](https://docs.rsyslog.com/doc//getting_started/beginner_tutorials/03-default-config.html#safe-way-to-add-your-rules) `etc/rsyslog.conf`. Thus, this variable identifies the directory to be used by this role for configurations.|
|`rsyslog_target_snippets_path`|Snippets are configuration files located in the directory `/etc/rsyslog.d/snippets/` that contain rule logic written in RainerScript and used by ruleset statements.|

`vars/main.yml`

|Variable|Description|
|---|---|
|`rsyslog_controller_snippets_path`|This directory contains snippets written in Jinja that the control node uses for deployment to managed nodes. Snippets should be created in this directory to be referenced by Ansible project directories.|

Dependencies
------------

This role has no dependencies to other roles in Ansible Galaxy.

Example Playbook
----------------

```
---

- name: Configure Rsyslog
  hosts: linux_servers
  roles:
    - rsyslog
```

Example Variables File
----------------
```
---

rsyslog_config_file: 01-test

input_modules:
  imudp: null
  imtcp: null

lookup_table:
  name: ip_addr-to-action
  nomatch: unknown
  type: string
  table:
    a:
      - 192.168.2.11
      - 192.168.2.12
    b:
      - 192.168.2.13
      - 192.168.2.14

templates:
  raw_message:
    type: list
    statements:
      - property:
          name: rawmsg

actions:
  forward_datagrams_to_self:
    type: omfwd
    target: 127.0.0.1
    port: 514
    protocol: udp
    template: raw_message
  forward_segments_to_self:
    type: omfwd
    target: 127.0.0.1
    port: 514
    protocol: tcp
    template: raw_message

rulesets:
  bifurcateEvents:
    - linux_servers_omfwd_actions

inputs:
  - type: imudp
    port: 8080
    address: "*"
    ruleset: bifurcateEvents
  - type: imtcp
    port: 8080
    address: "*"
    ruleset: bifurcateEvents
```

License
-------

GPL-3.0-only

Author Information
------------------

Please open issues in the remote repository https://github.com/bgebelek/ansible-role-rsyslog/issues for problems encountered while using this role. 
